import { StoreState } from '@bihealth/reev-frontend-lib/stores'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import createFetchMock from 'vitest-fetch-mock'

import { type ApiResponse, CaseInfo } from '@/api/caseInfo'

import { DEFAULT_CASE_INFO } from './constants'
import { LOCAL_STORAGE_PREFIX } from './constants'
import { useCaseInfoStore } from './store'
import { Ethnicity, Inheritance, Sex, StorageMode, Zygosity } from './types'

/** Example API Response */
const MOCK_RESPONSE: ApiResponse = {
  id: 'iduuid',
  user: 'useruuid',
  pseudonym: '',
  diseases: [],
  hpo_terms: [],
  inheritance: Inheritance.Unknown,
  affected_family_members: null,
  sex: Sex.Unknown,
  age_of_onset_month: null,
  ethnicity: Ethnicity.Unknown,
  zygosity: Zygosity.Unknown,
  family_segregation: null
}

const fetchMocker = createFetchMock(vi)

/** Example item key */
const ITEM_KEY = `${LOCAL_STORAGE_PREFIX}.caseInfo`

/** Key under which the active case id is persisted. */
const ACTIVE_CASE_ID_ITEM_KEY = `${LOCAL_STORAGE_PREFIX}.activeCaseId`

describe('case store with logged in user', () => {
  beforeEach(() => {
    setActivePinia(
      createTestingPinia({
        stubActions: false,
        initialState: {
          user: {
            storeState: StoreState.Active,
            currentUser: {
              id: 'test',
              email: 'test@example.com',
              is_active: true,
              is_superuser: false,
              is_verified: true,
              oauth_accounts: []
            }
          },
          caseInfo: {
            storageMode: StorageMode.Server,
            storeState: StoreState.Initial,
            caseInfo: DEFAULT_CASE_INFO
          },
          cadaPrio: {
            storeState: StoreState.Initial
          }
        }
      })
    )
    fetchMocker.enableMocks()
    fetchMocker.resetMocks()
    localStorage.clear()
  })

  it('clearData() should clear data', () => {
    // arrange:
    const store = useCaseInfoStore()
    store.storeState = StoreState.Active
    store.caseInfo = { ...DEFAULT_CASE_INFO, pseudonym: 'TestPseudonym' }

    // act:
    expect(store.caseInfo).not.toStrictEqual(DEFAULT_CASE_INFO)
    store.clearData()

    // assert:
    expect(store.caseInfo).toStrictEqual(DEFAULT_CASE_INFO)
  })

  it('initialize() should handle unauthorized access when loading case', async () => {
    // arrange:
    const store = useCaseInfoStore()
    store.storageMode = StorageMode.Server
    store.storeState = StoreState.Initial
    fetchMocker.mockResponseOnce(JSON.stringify({ detail: 'Unauthorized' }), { status: 401 })

    // act:
    await store.initialize()

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toBeCalledWith('/api/v1/caseinfo/list', {
      method: 'GET',
      credentials: 'include',
      mode: 'cors'
    })
    expect(store.storeState).toBe(StoreState.Active)
    expect(store.caseInfo).toStrictEqual(DEFAULT_CASE_INFO)
  })

  it('initialize() should handle not found when loading case', async () => {
    // arrange:
    const store = useCaseInfoStore()
    fetchMocker.mockResponseOnce(JSON.stringify([]))

    // act:
    await store.initialize()

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toBeCalledWith('/api/v1/caseinfo/list', {
      method: 'GET',
      credentials: 'include',
      mode: 'cors'
    })
    expect(store.storeState).toBe(StoreState.Active)
    expect(store.caseInfo).toStrictEqual(DEFAULT_CASE_INFO)
  })

  it('initialize() should handle server error when loading case', async () => {
    // arrange:
    const store = useCaseInfoStore()
    fetchMocker.mockReject(new Error('Internal Server Error'))

    // act:
    await store.initialize()

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toBeCalledWith('/api/v1/caseinfo/list', {
      method: 'GET',
      credentials: 'include',
      mode: 'cors'
    })
    expect(store.storeState).toBe(StoreState.Active)
    expect(store.caseInfo).toStrictEqual(DEFAULT_CASE_INFO)
  })

  it('initialize() should load the case list and select the persisted active case', async () => {
    // arrange:
    const store = useCaseInfoStore()
    const case1 = { ...MOCK_RESPONSE, id: 'case-1', pseudonym: 'first' }
    const case2 = { ...MOCK_RESPONSE, id: 'case-2', pseudonym: 'second' }
    fetchMocker.mockResponseOnce(JSON.stringify([case1, case2]))
    localStorage.setItem(ACTIVE_CASE_ID_ITEM_KEY, 'case-2')

    // act:
    await store.initialize()

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(store.caseList).toHaveLength(2)
    expect(store.caseInfo.pseudonym).toBe('second')
    expect(store.activeCaseId).toBe('case-2')
    expect(store.storeState).toBe(StoreState.Active)
  })

  it('initialize() should fall back to the first case when none is persisted', async () => {
    // arrange:
    const store = useCaseInfoStore()
    const case1 = { ...MOCK_RESPONSE, id: 'case-1', pseudonym: 'first' }
    const case2 = { ...MOCK_RESPONSE, id: 'case-2', pseudonym: 'second' }
    fetchMocker.mockResponseOnce(JSON.stringify([case1, case2]))

    // act:
    await store.initialize()

    // assert:
    expect(store.caseList).toHaveLength(2)
    expect(store.caseInfo.pseudonym).toBe('first')
    expect(store.activeCaseId).toBe('case-1')
  })

  it('selectCase() should switch the active case', async () => {
    // arrange:
    const store = useCaseInfoStore()
    const case1 = { ...DEFAULT_CASE_INFO, id: 'case-1', pseudonym: 'first' }
    const case2 = { ...DEFAULT_CASE_INFO, id: 'case-2', pseudonym: 'second' }
    store.caseList = [case1, case2]
    store.caseInfo = case1

    // act:
    await store.selectCase('case-2')

    // assert:
    expect(store.caseInfo).toStrictEqual(case2)
    expect(store.activeCaseId).toBe('case-2')
  })

  it('createCase() should create and activate a new case', async () => {
    // arrange:
    const store = useCaseInfoStore()
    const newCase = { ...DEFAULT_CASE_INFO, pseudonym: 'new' }
    fetchMocker.mockResponseOnce(
      JSON.stringify({ ...MOCK_RESPONSE, id: 'case-new', pseudonym: 'new' })
    )

    // act:
    await store.createCase(newCase)

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toBeCalledWith(
      '/api/v1/caseinfo/create',
      expect.objectContaining({
        method: 'POST',
        credentials: 'include',
        mode: 'cors'
      })
    )
    expect(store.caseList).toHaveLength(1)
    expect(store.caseInfo.id).toBe('case-new')
    expect(store.activeCaseId).toBe('case-new')
    expect(store.storeState).toBe(StoreState.Active)
  })

  it('updateCase() should handle unauthorized access when updating case', async () => {
    // arrange:
    const store = useCaseInfoStore()
    store.caseInfo = { ...DEFAULT_CASE_INFO, id: 'case-uuid-1', pseudonym: 'test' }
    fetchMocker.mockResponseOnce(JSON.stringify({ detail: 'Unauthorized' }), { status: 401 })

    // act:
    await store.updateCase(store.caseInfo)

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toBeCalledWith(
      '/api/v1/caseinfo/update?id=case-uuid-1',
      expect.objectContaining({
        method: 'PATCH',
        credentials: 'include',
        mode: 'cors'
      })
    )
    expect(store.storeState).toBe(StoreState.Error)
    expect(store.caseInfo).toStrictEqual({
      ...DEFAULT_CASE_INFO,
      id: 'case-uuid-1',
      pseudonym: 'test'
    })
  })

  it('updateCase() should handle server error when updating case', async () => {
    // arrange:
    const store = useCaseInfoStore()
    store.caseInfo = { ...DEFAULT_CASE_INFO, id: 'case-uuid-1', pseudonym: 'test' }
    fetchMocker.mockReject(new Error('Internal Server Error'))

    // act:
    await store.updateCase(store.caseInfo)

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toBeCalledWith(
      '/api/v1/caseinfo/update?id=case-uuid-1',
      expect.objectContaining({
        method: 'PATCH',
        credentials: 'include',
        mode: 'cors'
      })
    )
    expect(store.storeState).toBe(StoreState.Error)
    expect(store.caseInfo).toStrictEqual({
      ...DEFAULT_CASE_INFO,
      id: 'case-uuid-1',
      pseudonym: 'test'
    })
  })

  it('deleteCase() should delete case information', async () => {
    // arrange:
    const store = useCaseInfoStore()
    store.caseInfo = { ...DEFAULT_CASE_INFO, id: 'case-uuid-1', pseudonym: 'test' }
    fetchMocker.mockResponseOnce(JSON.stringify(MOCK_RESPONSE))

    // act:
    await store.deleteCase()

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith('/api/v1/caseinfo/delete?id=case-uuid-1', {
      method: 'DELETE',
      credentials: 'include',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
        accept: 'application/json'
      }
    })
    expect(store.storeState).toBe(StoreState.Active)
    expect(store.caseInfo).toStrictEqual(DEFAULT_CASE_INFO) // clearData runs when no cases remain
  })

  it('deleteCase() should handle unauthorized access when deleting case', async () => {
    // arrange:
    const store = useCaseInfoStore()
    store.caseInfo = { ...DEFAULT_CASE_INFO, id: 'case-uuid-1', pseudonym: 'TestPseudonym' }
    fetchMocker.mockRejectOnce(new Error('Unauthorized'))

    // act:
    await store.deleteCase()

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toBeCalledWith('/api/v1/caseinfo/delete?id=case-uuid-1', {
      method: 'DELETE',
      credentials: 'include',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
        accept: 'application/json'
      }
    })
    expect(store.storeState).toBe(StoreState.Error)
    expect(store.caseInfo).toStrictEqual({
      ...DEFAULT_CASE_INFO,
      id: 'case-uuid-1',
      pseudonym: 'TestPseudonym'
    })
  })

  it('should handle server error when deleting case', async () => {
    // arrange:
    const store = useCaseInfoStore()
    store.caseInfo = { ...DEFAULT_CASE_INFO, id: 'case-uuid-1', pseudonym: 'TestPseudonym' }
    fetchMocker.mockReject(new Error('Internal Server Error'))

    // act:
    await store.deleteCase()

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toBeCalledWith('/api/v1/caseinfo/delete?id=case-uuid-1', {
      method: 'DELETE',
      credentials: 'include',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
        accept: 'application/json'
      }
    })
    expect(store.storeState).toBe(StoreState.Error)
    expect(store.caseInfo).toStrictEqual({
      ...DEFAULT_CASE_INFO,
      id: 'case-uuid-1',
      pseudonym: 'TestPseudonym'
    })
  })

  it('should load case information', async () => {
    // arrange:
    const store = useCaseInfoStore()
    fetchMocker.mockResponse(JSON.stringify([{ ...MOCK_RESPONSE, pseudonym: 'TestPseudonym' }]))

    // act:
    await store.initialize()

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toBeCalledWith('/api/v1/caseinfo/list', {
      method: 'GET',
      credentials: 'include',
      mode: 'cors'
    })
    expect(store.storeState).toBe(StoreState.Active)
    expect(store.caseInfo).toEqual({ ...DEFAULT_CASE_INFO, pseudonym: 'TestPseudonym' })
  })

  it('should update case information', async () => {
    // arrange:
    const store = useCaseInfoStore()
    const updatedCaseInfo = { ...DEFAULT_CASE_INFO, id: 'case-uuid-1', pseudonym: 'test' }
    store.caseInfo = updatedCaseInfo
    expect(store.storeState).toBe(StoreState.Initial)
    expect(store.caseInfo).toStrictEqual(updatedCaseInfo)
    fetchMocker.mockResponseOnce(
      JSON.stringify({ ...MOCK_RESPONSE, id: 'case-uuid-1', pseudonym: 'test' })
    )

    // act:
    await store.updateCase(updatedCaseInfo)

    // assert:
    expect(fetchMocker).toBeCalledTimes(1)
    expect(fetchMock).toBeCalledWith('/api/v1/caseinfo/update?id=case-uuid-1', {
      headers: {
        'Content-Type': 'application/json',
        accept: 'application/json'
      },
      method: 'PATCH',
      credentials: 'include',
      mode: 'cors',
      body: '{\n\
      "pseudonym": "test",\n\
      "diseases": [],\n\
      "hpo_terms": [],\n\
      "inheritance": "reev:unknown_inheritance",\n\
      "affected_family_members": undefined,\n\
      "sex": "reev:unknown_sex",\n\
      "age_of_onset_month": undefined,\n\
      "ethincity": "reev:unknown_ethnicity",\n\
      "zygosity": "reev:unknown_zygosity",\n\
      "family_segregation": undefined\n\
    }'
    })
    expect(store.storeState).toBe(StoreState.Active)
    expect(store.caseInfo).toEqual(updatedCaseInfo)
  })
})

// NB: we cannot run in parallel as local storage is currently shared
describe('case store with local storage', () => {
  const getItemSpy = vi.spyOn(Storage.prototype, 'getItem')
  const setItemSpy = vi.spyOn(Storage.prototype, 'setItem')
  const removeItemSpy = vi.spyOn(Storage.prototype, 'removeItem')
  const clearSpy = vi.spyOn(Storage.prototype, 'clear')

  beforeEach(() => {
    setActivePinia(
      createTestingPinia({
        stubActions: false,
        initialState: {
          user: {
            storeState: StoreState.Active,
            currentUser: undefined
          },
          caseInfo: {
            storageMode: StorageMode.Local,
            state: StoreState.Initial
          }
        }
      })
    )
    fetchMocker.enableMocks()
    fetchMocker.resetMocks()

    localStorage.clear()
    getItemSpy.mockClear()
    setItemSpy.mockClear()
    removeItemSpy.mockClear()
    clearSpy.mockClear()
  })

  it('clearData() should clear data', () => {
    // arrange:
    const store = useCaseInfoStore()
    store.caseInfo = { ...DEFAULT_CASE_INFO, pseudonym: 'TestPseudonym' }

    // act:
    store.clearData()

    // assert:
    expect(fetchMocker).not.toBeCalled()
    expect(store.caseInfo).toStrictEqual(DEFAULT_CASE_INFO)
    expect(getItemSpy).not.toBeCalled()
    expect(setItemSpy).not.toBeCalled()
    expect(removeItemSpy).not.toBeCalled()
    expect(clearSpy).not.toBeCalled()
  })

  it('deleteCase() should delete case information', async () => {
    // arrange:
    const caseInfo = { ...DEFAULT_CASE_INFO, pseudonym: 'TestPseudonym' }
    localStorage.setItem(ITEM_KEY, JSON.stringify(CaseInfo.toJson(caseInfo)))
    const store = useCaseInfoStore()
    store.caseInfo = caseInfo

    // act:
    await store.deleteCase()

    // assert:
    expect(fetchMocker).not.toBeCalled()
    expect(store.storeState).toBe(StoreState.Active)
    expect(store.caseInfo).toStrictEqual(DEFAULT_CASE_INFO) // assuming clearData is called in deleteCase
    expect(localStorage.getItem(ITEM_KEY)).toBeNull()
    expect(getItemSpy).toBeCalled()
    expect(setItemSpy).toBeCalled()
    expect(removeItemSpy).toHaveBeenCalledOnce()
    expect(removeItemSpy).toHaveBeenCalledWith(ITEM_KEY)
    expect(clearSpy).not.toBeCalled()
  })

  it('initialize() should load case information', async () => {
    // arrange:
    const caseInfo = { ...DEFAULT_CASE_INFO, pseudonym: 'TestPseudonym' }
    const store = useCaseInfoStore()
    localStorage.setItem(ITEM_KEY, JSON.stringify(CaseInfo.toJson(caseInfo)))
    expect(store.caseInfo).toStrictEqual(DEFAULT_CASE_INFO)

    // act:
    await store.initialize()

    // assert:
    expect(fetchMocker).not.toBeCalled()
    expect(store.storeState).toBe(StoreState.Active)
    expect(store.caseInfo).toStrictEqual(caseInfo)
    expect(localStorage.getItem(ITEM_KEY)).toStrictEqual(JSON.stringify(CaseInfo.toJson(caseInfo)))
    expect(getItemSpy).toBeCalled()
    expect(setItemSpy).toBeCalled()
    expect(removeItemSpy).not.toHaveBeenCalled()
    expect(clearSpy).not.toBeCalled()
  })

  it('updateCase() should update case information', async () => {
    // arrange:
    localStorage.setItem(ITEM_KEY, JSON.stringify(CaseInfo.toJson(DEFAULT_CASE_INFO)))
    const store = useCaseInfoStore()
    const updatedCaseInfo = { ...DEFAULT_CASE_INFO, pseudonym: 'test' }
    expect(store.storeState).toBe(StoreState.Initial)
    expect(store.caseInfo).toStrictEqual(DEFAULT_CASE_INFO)

    // act:
    await store.updateCase(updatedCaseInfo)

    // assert:
    expect(fetchMocker).not.toBeCalled()
    expect(store.storeState).toBe(StoreState.Active)
    expect(store.caseInfo).toEqual(updatedCaseInfo)
    expect(localStorage.getItem(ITEM_KEY)).toStrictEqual(
      JSON.stringify(CaseInfo.toJson(updatedCaseInfo))
    )
    expect(getItemSpy).toBeCalled()
    expect(setItemSpy).toBeCalled()
    expect(removeItemSpy).not.toHaveBeenCalled()
    expect(clearSpy).not.toBeCalled()
  })
})
