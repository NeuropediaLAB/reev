<!--
Language switcher: toggles the active UI language (es default, en available).
Persists the choice in localStorage and refreshes the document title.
-->
<script setup lang="ts">
import { nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

import { SUPPORTED_LOCALES, type SupportedLocale, currentLocale, setLocale } from '@/i18n'

const { t } = useI18n()
const route = useRoute()

const LOCALE_LABELS: Record<SupportedLocale, string> = {
  es: 'Español',
  en: 'English'
}

function change(locale: SupportedLocale) {
  setLocale(locale)
  nextTick(() => {
    document.title = (route.meta.title as string) ?? (t('app.title') as string)
  })
}
</script>

<template>
  <v-menu>
    <template #activator="{ props: vProps }">
      <v-btn
        icon="mdi-translate"
        :title="$t('language.switch')"
        :aria-label="String($t('language.switch'))"
        v-bind="vProps"
      />
    </template>
    <v-list>
      <v-list-item
        v-for="loc in SUPPORTED_LOCALES"
        :key="loc"
        :active="loc === currentLocale()"
        @click="change(loc)"
      >
        <v-list-item-title>{{ LOCALE_LABELS[loc] }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>
