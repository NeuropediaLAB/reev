<!--
This component displays the `ClinvarsubThreadList` component for the profile.
-->
<script setup lang="ts">
import ClinvarsubThreadList from '../ClinvarsubCard/ClinvarsubThreadList.vue'
</script>

<template>
  <v-card>
    <v-card-title class="pb-0"> {{ $t('profileSubmissionActivity.title') }} </v-card-title>
    <v-card-subtitle class="text-overline">
      {{ $t('profileSubmissionActivity.subtitle') }}
    </v-card-subtitle>
    <v-card-text>
      <p class="text-body-1">
        {{ $t('profileSubmissionActivity.intro') }}
      </p>

      <ClinvarsubThreadList :show-variant-links="true" />
    </v-card-text>
  </v-card>
</template>
