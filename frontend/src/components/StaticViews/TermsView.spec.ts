import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createVuetify } from 'vuetify'
import { md3 } from 'vuetify/blueprints'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import TermsView from './TermsView.vue'

const vuetify = createVuetify({ blueprint: md3, components, directives })

describe.concurrent('TermsView', async () => {
  it('renders the terms of use content in Spanish (default locale)', async () => {
    // arrange: i18n is registered globally in vitest.setup; default locale is `es`
    const wrapper = mount(TermsView, {
      global: {
        plugins: [vuetify]
      }
    })

    // assert: the terms render in the default (Spanish) locale
    expect(wrapper.text()).toContain(
      'neuropediaLAB-REEV es un software solo para uso en investigación'
    )
    expect(wrapper.text()).toContain(
      'El software se proporciona "tal cual", sin garantía de ningún tipo'
    )
  })
})
