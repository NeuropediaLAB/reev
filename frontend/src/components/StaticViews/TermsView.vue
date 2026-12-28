<template>
  <v-card>
    <v-card-title>{{ $t('terms.title') }}</v-card-title>
    <v-divider />
    <v-card-text>
      <div class="text-h6">{{ $t('terms.intendedUseTitle') }}</div>
      <p>{{ $t('terms.intendedUseText') }}</p>

      <div class="text-h6">{{ $t('terms.disclaimerTitle') }}</div>
      <p>
        {{ $t('terms.disclaimerBody') }}
      </p>

      <div class="text-h6">{{ $t('terms.liabilityTitle') }}</div>
      <p>
        {{ $t('terms.liabilityBody') }}
      </p>

      <div class="text-h6">{{ $t('terms.cookieTitle') }}</div>
      <p>
        {{ $t('terms.cookieBody1') }}
      </p>
      <p>
        {{ $t('terms.cookieBody2') }}
      </p>

      <div class="text-h6">{{ $t('terms.usageTitle') }}</div>
      <p>
        {{ $t('terms.usageBody') }}
      </p>

      <div class="text-h6">{{ $t('terms.postedContentTitle') }}</div>
      <p>
        {{ $t('terms.postedContentText') }}
      </p>
      <p>
        {{ $t('terms.publicText') }}
      </p>
      <p>
        {{ $t('terms.ccIntro') }}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank">
          {{ $t('terms.ccLicense') }}
          <small><v-icon>mdi-launch</v-icon></small> </a
        >.
      </p>
    </v-card-text>
  </v-card>
</template>
