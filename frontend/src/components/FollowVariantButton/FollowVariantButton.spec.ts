import { setupMountedComponents } from '@bihealth/reev-frontend-lib/lib/testUtils'
import { StoreState } from '@bihealth/reev-frontend-lib/stores'
import { describe, expect, it } from 'vitest'

import { type UserData } from '@/stores/user'

import FollowVariantButton from './FollowVariantButton.vue'

/** Example logged-in user. */
const testUser: UserData = {
  id: '2c0a153e-5e8c-11ee-8c99-0242ac120002',
  email: 'doctor@example.com',
  is_active: true,
  is_superuser: false,
  is_verified: true,
  oauth_accounts: []
}

/** A seqvar identifier as built by the detail views. */
const seqvarId = 'grch37-17-41215920-G-T'

describe.concurrent('FollowVariantButton.vue', () => {
  it('shows the login hint when logged out', async () => {
    // arrange:
    const { wrapper } = await setupMountedComponents(
      { component: FollowVariantButton },
      {
        props: { objType: 'seqvar', objId: seqvarId },
        initialStoreState: {
          user: { currentUser: null },
          caseInfo: { caseInfo: {} },
          caseArchive: { variants: [], storeState: StoreState.Initial, message: null }
        }
      }
    )

    // act: nothing, only test rendering

    // assert:
    expect(wrapper.text()).toContain('Inicia sesión para seguir variantes')
  })

  it('shows the no-case hint when logged in without a case', async () => {
    // arrange:
    const { wrapper } = await setupMountedComponents(
      { component: FollowVariantButton },
      {
        props: { objType: 'seqvar', objId: seqvarId },
        initialStoreState: {
          user: { currentUser: testUser },
          // the placeholder id means "no case stored yet"
          caseInfo: { caseInfo: { id: 'iduuid' } },
          caseArchive: { variants: [], storeState: StoreState.Initial, message: null }
        }
      }
    )

    // act: nothing, only test rendering

    // assert:
    expect(wrapper.text()).toContain('Crea un caso para seguir variantes')
  })

  it('shows the follow button when the variant is not followed yet', async () => {
    // arrange:
    const { wrapper } = await setupMountedComponents(
      { component: FollowVariantButton },
      {
        props: { objType: 'seqvar', objId: seqvarId },
        initialStoreState: {
          user: { currentUser: testUser },
          caseInfo: { caseInfo: { id: 'case-1' } },
          caseArchive: { variants: [], storeState: StoreState.Active, message: null }
        }
      }
    )

    // act: nothing, only test rendering

    // assert:
    expect(wrapper.text()).toContain('Seguir variante')
  })

  it('shows the following state when the variant is already followed', async () => {
    // arrange:
    const { wrapper } = await setupMountedComponents(
      { component: FollowVariantButton },
      {
        props: { objType: 'seqvar', objId: seqvarId },
        initialStoreState: {
          user: { currentUser: testUser },
          caseInfo: { caseInfo: { id: 'case-1' } },
          caseArchive: {
            variants: [
              {
                id: 'variant-1',
                case_info: 'case-1',
                obj_type: 'seqvar',
                obj_id: seqvarId,
                genome_build: 'grch37',
                follow: true
              }
            ],
            storeState: StoreState.Active,
            message: null
          }
        }
      }
    )

    // act: nothing, only test rendering

    // assert:
    expect(wrapper.text()).toContain('Siguiendo')
  })
})
