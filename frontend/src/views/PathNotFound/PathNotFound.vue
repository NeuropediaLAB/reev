<script setup lang="ts">
import { defineComponent } from 'vue'

defineComponent({
  name: 'PathNotFound'
})
</script>

<template>
  <v-card class="not-found">
    <v-card-title>{{ $t('notFound.title') }}</v-card-title>
    <v-card-text>
      <p>{{ $t('notFound.text') }}</p>
      <router-link to="/"> {{ $t('notFound.goHome') }} </router-link>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.not-found {
  text-align: center;
  margin-top: 100px;
  font-size: 24px;
}
</style>
