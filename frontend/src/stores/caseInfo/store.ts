/**
 * Store for case information.
 */
import { StoreState } from '@bihealth/reev-frontend-lib/stores/types'
import { defineStore } from 'pinia'
import { ref } from 'vue'

import { CaseInfoClient } from '@/api/caseInfo/api'
import { CaseInfo, StorageMode, isCaseInfo$Api, isFailureInfo } from '@/api/caseInfo/types'
import { MITT } from '@/lib/utils'
import { useCadaPrioStore } from '@/stores/cadaPrio'
import { Events as UserStoreEvents, useUserStore } from '@/stores/user'

import { DEFAULT_CASE_INFO, LOCAL_STORAGE_PREFIX } from './constants'

/** True if the given case id belongs to a real (server) case, not the placeholder. */
const isRealCaseId = (id: string | undefined): id is string => !!id && id !== DEFAULT_CASE_INFO.id

export const useCaseInfoStore = defineStore('caseInfo', () => {
  /** Current storage mode, set on initialization. */
  const storageMode = ref<StorageMode>(StorageMode.Local)
  /** The current store state. */
  const storeState = ref<StoreState>(StoreState.Initial)

  /** Currently stored case information (the active case). */
  const caseInfo = ref<CaseInfo>(structuredClone(DEFAULT_CASE_INFO))
  /** All case information records of the current user (server mode only). */
  const caseList = ref<CaseInfo[]>([])
  /** The id of the currently active case, persisted across reloads. */
  const activeCaseId = ref<string | null>(null)

  /** Clear all data from store. */
  const clearData = () => {
    caseInfo.value = structuredClone(DEFAULT_CASE_INFO)
  }

  /** Persist the id of the active case in the local storage. */
  const persistActiveCaseId = (id: string | null) => {
    activeCaseId.value = id
    if (id) {
      localStorage.setItem(`${LOCAL_STORAGE_PREFIX}.activeCaseId`, id)
    } else {
      localStorage.removeItem(`${LOCAL_STORAGE_PREFIX}.activeCaseId`)
    }
  }

  /**
   * Make the given case the active one: update `caseInfo`, the persisted active
   * id, and the matching entry in `caseList`.
   *
   * @param caseData the case to activate
   */
  const setActiveCase = (caseData: CaseInfo) => {
    caseInfo.value = caseData
    persistActiveCaseId(isRealCaseId(caseData.id) ? caseData.id : null)
    const idx = caseList.value.findIndex((item) => item.id === caseData.id)
    if (idx >= 0) {
      caseList.value[idx] = caseData
    }
  }

  /** Refresh the `cadaPrioStore` when the current case's terms change. */
  const refreshCadaPrioStore = async () => {
    const cadaPrioStore = useCadaPrioStore()
    await cadaPrioStore.loadData(
      caseInfo.value.hpoTerms.map((item) => item.termId),
      { skipClear: true }
    )
  }

  /**
   * Setup the event handlers.
   *
   * Currently, we only listen to the login/logout events.
   */
  const setupEventHandlers = () => {
    MITT.on(UserStoreEvents.Login, async () => {
      await initialize(true)
    })
    MITT.on(UserStoreEvents.Logout, async () => {
      await initialize(true)
    })
  }

  /**
   * Initialize the case store.
   *
   * @param force whether to force initialization
   */
  const initialize = async (force: boolean = false) => {
    if (storeState.value === StoreState.Active && !force) {
      return // do not initialize twice
    }

    // Ensure initialization of the dependent stores (only user store).
    const userStore = useUserStore()
    await userStore.initialize()

    // Adjust the storage mode dependent on the login state and setup event handlers.
    storageMode.value = userStore.currentUser ? StorageMode.Server : StorageMode.Local
    setupEventHandlers()

    // Load case from storage.
    await loadCase()
  }

  /**
   * Internal function to load the current case.
   *
   * This function is private to the store.
   */
  const loadCase = async () => {
    if (storageMode.value === StorageMode.Local) {
      storeState.value = StoreState.Loading
      const storeData = localStorage.getItem(`${LOCAL_STORAGE_PREFIX}.caseInfo`)
      if (!storeData) {
        clearData()
      } else {
        caseInfo.value = CaseInfo.fromJson(JSON.parse(storeData))
      }

      // Ensure that we do not obtain undefined HPO terms.  This is similar to
      // the code in the case info card.  In the error case, we clear the data.
      // This can happen if the user has "legacy" data. in the local store.
      try {
        const tmp = caseInfo.value.hpoTerms.map((term) => term.termId)
        // @ts-ignore
        if (tmp.includes(undefined)) {
          throw new Error('Invalid HPO terms')
        }
      } catch (e) {
        clearData()
      }

      storeState.value = StoreState.Active
    } else {
      storeState.value = StoreState.Loading
      try {
        const client = new CaseInfoClient()
        // `/caseinfo/list` instead of `/caseinfo/get`: the latter answers 404 when
        // the user has no case yet, which shows up as a console network error.
        const result = await client.fetchCaseInfoList()
        if (!Array.isArray(result)) {
          // request failed (e.g. not authorized): keep the defaults
          clearData()
          caseList.value = []
          persistActiveCaseId(null)
          storeState.value = StoreState.Active
          return
        }
        caseList.value = result.map((item) => CaseInfo.fromJson(item))
        if (caseList.value.length === 0) {
          // no case stored on the server yet, keep the defaults
          clearData()
          persistActiveCaseId(null)
          storeState.value = StoreState.Active
          return
        }
        // select the persisted active case, falling back to the first one
        const persistedId = localStorage.getItem(`${LOCAL_STORAGE_PREFIX}.activeCaseId`)
        const selected = caseList.value.find((item) => item.id === persistedId) ?? caseList.value[0]
        setActiveCase(selected)

        // refresh CADA prio store after loading case
        await refreshCadaPrioStore()

        storeState.value = StoreState.Active
      } catch (e) {
        clearData()
        storeState.value = StoreState.Active
      }
    }
  }

  /**
   * Switch the active case to the one with the given id.
   *
   * @param id the case information id to activate
   */
  const selectCase = async (id: string) => {
    const caseData = caseList.value.find((item) => item.id === id)
    if (!caseData) {
      return
    }
    setActiveCase(caseData)
    await refreshCadaPrioStore()
  }

  /**
   * Create a new case on the server and make it the active one.
   *
   * @param caseData the case data to create
   */
  const createCase = async (caseData: CaseInfo) => {
    if (storageMode.value !== StorageMode.Server) {
      return
    }
    storeState.value = StoreState.Loading
    try {
      const client = new CaseInfoClient()
      const result = await client.createCaseInfo(caseData)
      if (!isCaseInfo$Api(result)) {
        throw new Error('Response is not a valid case info')
      }
      const created = CaseInfo.fromJson(result)
      caseList.value = [...caseList.value, created]
      setActiveCase(created)

      // refresh CADA prio store after creating the case
      await refreshCadaPrioStore()

      storeState.value = StoreState.Active
    } catch (e) {
      storeState.value = StoreState.Error
    }
  }

  /**
   * Update the case information to server or local storage.
   *
   * @param caseData the case data to apply to the store
   */
  const updateCase = async (caseData: CaseInfo) => {
    if (storageMode.value === StorageMode.Local) {
      storeState.value = StoreState.Loading
      caseInfo.value = caseData
      localStorage.setItem(
        `${LOCAL_STORAGE_PREFIX}.caseInfo`,
        JSON.stringify(CaseInfo.toJson(caseData))
      )
      storeState.value = StoreState.Active
      return
    }
    storeState.value = StoreState.Loading
    try {
      const client = new CaseInfoClient()
      const id = isRealCaseId(caseData.id) ? caseData.id : undefined
      if (id) {
        const updatedCase = await client.updateCaseInfo(caseData, id)
        if (!isCaseInfo$Api(updatedCase)) {
          throw new Error('Response is not a valid case info')
        }
        setActiveCase(CaseInfo.fromJson(updatedCase))
      } else {
        // no case stored on the server yet, create it now
        const created = await client.createCaseInfo(caseData)
        if (!isCaseInfo$Api(created)) {
          throw new Error('Response is not a valid case info')
        }
        const createdCase = CaseInfo.fromJson(created)
        caseList.value = [...caseList.value, createdCase]
        setActiveCase(createdCase)
      }

      // refresh CADA prio store after loading case
      await refreshCadaPrioStore()

      storeState.value = StoreState.Active
    } catch (e) {
      storeState.value = StoreState.Error
    }
  }

  /** Delete the active case in the server or local storage. */
  const deleteCase = async () => {
    if (storageMode.value === StorageMode.Local) {
      storeState.value = StoreState.Loading
      localStorage.removeItem(`${LOCAL_STORAGE_PREFIX}.caseInfo`)
      clearData()
      storeState.value = StoreState.Active
      return
    }
    storeState.value = StoreState.Loading
    try {
      const client = new CaseInfoClient()
      const id = isRealCaseId(caseInfo.value.id) ? caseInfo.value.id : undefined
      if (!id) {
        // no case to delete
        clearData()
        storeState.value = StoreState.Active
        return
      }
      const result = await client.deleteCaseInfo(id)
      if (isFailureInfo(result) && result.message === 'Unauthorized') {
        storeState.value = StoreState.Error
        return
      }
      // drop the case from the list and activate the next one (if any)
      caseList.value = caseList.value.filter((item) => item.id !== id)
      if (caseList.value.length > 0) {
        setActiveCase(caseList.value[0])
      } else {
        clearData()
        persistActiveCaseId(null)
      }

      // refresh CADA prio store after clearing the case
      await refreshCadaPrioStore()

      storeState.value = StoreState.Active
    } catch (e) {
      storeState.value = StoreState.Error
    }
  }

  return {
    storageMode,
    storeState,
    caseInfo,
    caseList,
    activeCaseId,
    initialize,
    clearData,
    updateCase,
    deleteCase,
    selectCase,
    createCase
  }
})
