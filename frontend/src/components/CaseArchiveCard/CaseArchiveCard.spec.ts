import { setupMountedComponents } from '@bihealth/reev-frontend-lib/lib/testUtils'
import { StoreState } from '@bihealth/reev-frontend-lib/stores'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { useCaseArchiveStore } from '@/stores/casearchive'

import CaseArchiveCard from './CaseArchiveCard.vue'

/** Example re-analysis run as returned by the API. */
const MOCK_RUN = {
  id: 'run-uuid',
  trigger: 'manual',
  status: 'success',
  data_signature: 'sig-123',
  data_versions: null,
  n_variants: 5,
  n_changed: 2,
  n_failed: 0,
  error: null,
  started_at: '2026-10-01T10:00:00',
  finished_at: '2026-10-01T10:05:00'
}

/** Initial state of the case archive store with an active case. */
const ACTIVE_STATE = {
  caseArchive: {
    storeState: StoreState.Active,
    message: null,
    variants: [],
    summary: null,
    alerts: [],
    dataVersions: [],
    history: {},
    lastRun: null,
    runs: [MOCK_RUN]
  }
}

describe.concurrent('CaseArchiveCard', async () => {
  it('renders the runs history button in the active state.', async () => {
    // arrange:
    const { wrapper } = await setupMountedComponents(
      { component: CaseArchiveCard },
      { initialStoreState: ACTIVE_STATE }
    )

    // act: nothing, only test rendering

    // assert:
    expect(wrapper.text()).toContain('Historial de ejecuciones')
  })

  it('loads the runs and opens the dialog when the button is clicked.', async () => {
    // arrange:
    const { wrapper, pinia } = await setupMountedComponents(
      { component: CaseArchiveCard },
      { initialStoreState: ACTIVE_STATE }
    )
    const runsButton = wrapper
      .findAllComponents({ name: 'VBtn' })
      .find((btn) => btn.text().includes('Historial de ejecuciones'))

    // act:
    await runsButton!.trigger('click')
    await flushPromises()

    // assert: the store action was invoked and the dialog shows the runs
    const store = useCaseArchiveStore(pinia)
    expect(store.loadRuns).toHaveBeenCalled()
    expect(document.body.textContent).toContain('Ejecuciones de reanálisis')
    expect(document.body.textContent).toContain('manual')
  })
})
