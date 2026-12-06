<script setup lang="ts">
const rawAppVersion = __APP_VERSION__
const arr = rawAppVersion.split('@')
const appVersion = arr[arr.length - 1]
</script>

<template>
  <v-footer app>
    <small>
      {{ $t('footer.developedBy') }}
      <a href="mailto:cubi-helpdesk@bih-charite.de">cubi-helpdesk@bih-charite.de</a>.
      {{ $t('footer.nameAndVersion') }} {{ appVersion }}.
      <router-link to="/info#terms-of-use">
        {{ $t('footer.termsOfUse') }}
        <small> <v-icon>mdi-arrow-right-circle-outline</v-icon> </small> </router-link
      >.
    </small>
  </v-footer>
</template>
