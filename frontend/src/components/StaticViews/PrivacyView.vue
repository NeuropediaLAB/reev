<template>
  <v-card>
    <v-card-title>{{ $t('privacy.title') }}</v-card-title>
    <v-divider />
    <v-card-text>
      <p>
        {{ $t('privacy.see') }}
        <a href="https://www.bihealth.org/en/privacy" target="_blank">
          {{ $t('privacy.bihPolicy') }}
        </a>
      </p>
    </v-card-text>
  </v-card>
</template>
