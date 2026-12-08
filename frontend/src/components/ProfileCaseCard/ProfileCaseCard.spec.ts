import { setupMountedComponents } from '@bihealth/reev-frontend-lib/lib/testUtils'
import { StoreState } from '@bihealth/reev-frontend-lib/stores'
import { describe, expect, it } from 'vitest'

import { DEFAULT_CASE_INFO, StorageMode } from '@/stores/caseInfo'

import CaseCard from './ProfileCaseCard.vue'

describe.concurrent('CaseCard', async () => {
  it('renders the CaseCard information.', async () => {
    // arrange:
    const { wrapper } = await setupMountedComponents(
      { component: CaseCard },
      {
        initialStoreState: {
          caseInfo: {
            storeState: StoreState.Active
          },
          terms: {
            storeState: StoreState.Active
          },
          cadaPrio: {
            storeState: StoreState.Active
          }
        }
      }
    )

    // act: nothing, only test rendering

    // assert:
    expect(wrapper.text()).toContain('Información del caso')
    const vForm = wrapper.findComponent({ name: 'VForm' })
    expect(vForm.exists()).toBe(true)
  })

  it('renders the CaseCard while loading', async () => {
    // arrange:
    const { wrapper } = await setupMountedComponents(
      { component: CaseCard },
      {
        initialStoreState: {
          caseInfo: {
            storeState: StoreState.Loading
          },
          terms: {
            storeState: StoreState.Active
          },
          cadaPrio: {
            storeState: StoreState.Active
          }
        }
      }
    )

    // act: nothing, only test rendering

    // assert:
    const vProgressCircular = wrapper.findComponent({ name: 'VProgressCircular' })
    expect(vProgressCircular.exists()).toBe(true)
  })

  it('renders the CaseCard with error State.', async () => {
    // arrange:
    const { wrapper } = await setupMountedComponents(
      { component: CaseCard },
      {
        initialStoreState: {
          caseInfo: {
            storeState: StoreState.Error
          },
          terms: {
            storeState: StoreState.Active
          },
          cadaPrio: {
            storeState: StoreState.Active
          }
        }
      }
    )

    // act: nothing, only test rendering

    // assert:
    expect(wrapper.text()).not.toContain('Información del caso')
    expect(wrapper.text()).toContain('Error al cargar los datos.')
  })

  it('renders the case switcher in server mode.', async () => {
    // arrange:
    const caseOne = { ...DEFAULT_CASE_INFO, id: 'case-1', pseudonym: 'Case One' }
    const caseTwo = { ...DEFAULT_CASE_INFO, id: 'case-2', pseudonym: 'Case Two' }
    const { wrapper } = await setupMountedComponents(
      { component: CaseCard },
      {
        initialStoreState: {
          caseInfo: {
            storeState: StoreState.Active,
            storageMode: StorageMode.Server,
            caseList: [caseOne, caseTwo],
            activeCaseId: 'case-1',
            caseInfo: caseOne
          },
          terms: {
            storeState: StoreState.Active
          },
          cadaPrio: {
            storeState: StoreState.Active
          }
        }
      }
    )

    // act: nothing, only test rendering

    // assert:
    expect(wrapper.text()).toContain('Nuevo caso')
    const vSelect = wrapper.findComponent({ name: 'VSelect' })
    expect(vSelect.props('items')).toEqual([
      { id: 'case-1', title: 'Case One' },
      { id: 'case-2', title: 'Case Two' }
    ])
  })

  it('hides the case switcher in local mode.', async () => {
    // arrange:
    const { wrapper } = await setupMountedComponents(
      { component: CaseCard },
      {
        initialStoreState: {
          caseInfo: {
            storeState: StoreState.Active,
            storageMode: StorageMode.Local
          },
          terms: {
            storeState: StoreState.Active
          },
          cadaPrio: {
            storeState: StoreState.Active
          }
        }
      }
    )

    // act: nothing, only test rendering

    // assert:
    expect(wrapper.text()).not.toContain('Nuevo caso')
  })
})
