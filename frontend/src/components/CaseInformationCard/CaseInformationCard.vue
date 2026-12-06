<script setup lang="ts">
import { roundIt } from '@bihealth/reev-frontend-lib/lib/utils'
import { useCadaPrioStore } from '@bihealth/reev-frontend-lib/stores/cadaPrio'
import _ from 'lodash'
import { computed, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import {
  Ethnicity,
  Inheritance,
  InheritanceLabels,
  Sex,
  SexLabels,
  StorageMode,
  Zygosity,
  ZygosityLabels,
  ethnicityLabels,
  useCaseInfoStore
} from '@/stores/caseInfo'
import { useTermsStore } from '@/stores/terms'

/** This component's emits. */
const emit = defineEmits<{
  (eventName: 'clickClose'): void
}>()

const caseStore = useCaseInfoStore()
const termsStore = useTermsStore()
const cadaPrioStore = useCadaPrioStore()
const { t } = useI18n()
const cadaPrioRankingFields = ref([
  { title: '#', key: 'rank' },
  { title: 'Gene Symbol', key: 'geneSymbol' },
  { title: 'Score', key: 'score' }
])

const form = ref(null)

const inheritanceOptions = computed(() => {
  return Object.values(Inheritance).map((value) => {
    return {
      text: InheritanceLabels.get(value),
      value: value
    }
  })
})

const ethnicityOptions = computed(() => {
  return Object.values(Ethnicity).map((value) => {
    return {
      text: ethnicityLabels.get(value),
      value: value
    }
  })
})

const sexOptions = computed(() => {
  return Object.values(Sex).map((value) => {
    return {
      text: SexLabels.get(value),
      value: value
    }
  })
})

const zygosityOptions = computed(() => {
  return Object.values(Zygosity).map((value) => {
    return {
      text: ZygosityLabels.get(value),
      value: value
    }
  })
})

const loadDataToStore = async () => {
  await caseStore.initialize()
  if (caseStore.caseInfo.hpoTerms.length > 0) {
    const hpoTermsList: string[] = caseStore.caseInfo.hpoTerms.map((term) => term.termId)
    await cadaPrioStore.loadData(hpoTermsList)
  }
}

const saveChanges = () => {
  if (!form.value) {
    return
  }
  if ((form.value as any).validate()) {
    caseStore.updateCase(caseStore.caseInfo)
  }
}

const deleteCaseInformation = () => {
  caseStore.deleteCase()
}

const validateAgeOfOnset = (value: string) => {
  const pattern = /^[0-9]*$/
  return pattern.test(value) || t('caseInfo.ageOfOnsetMustBeNumber')
}

const hpoIsLoading = ref(false)
const omimIsLoading = ref(false)
const hpoSearchQuery = ref()
const omimSearchQuery = ref()

// Debounced fetchTerms functions
const debouncedHpoFetchTerms = _.debounce(async (query: string) => {
  if (!query) return
  hpoIsLoading.value = true
  try {
    await termsStore.fetchHpoTerms(query)
  } finally {
    hpoIsLoading.value = false
  }
}, 250)

const debouncedOmimFetchTerms = _.debounce(async (query: string) => {
  if (!query) return
  omimIsLoading.value = true
  try {
    await termsStore.fetchOmimTerms(query)
  } finally {
    omimIsLoading.value = false
  }
}, 250)

onMounted(async () => {
  loadDataToStore()
})

watch(
  () => caseStore.caseInfo.hpoTerms,
  async () => {
    if (caseStore.caseInfo.hpoTerms.length > 0) {
      const hpoTermsList: string[] = caseStore.caseInfo.hpoTerms.map((term) => term.termId)
      await cadaPrioStore.loadData(hpoTermsList)
    }
  }
)
</script>

<template>
  <div>
    <v-row no-gutters>
      <v-col>
        <v-card>
          <v-responsive min-width="300">
            <v-card-title>{{ $t('caseInfo.title') }}</v-card-title>
            <v-card-text>
              <p class="text-body-2 pb-3">
                {{ $t('caseInfo.intro') }}
              </p>
              <p v-if="caseStore.storageMode === StorageMode.Local" class="text-body-2 pb-3">
                {{ $t('caseInfo.localStorageHint') }}
              </p>
              <v-form ref="form">
                <v-text-field
                  v-model="caseStore.caseInfo.pseudonym"
                  class="pb-3"
                  :label="$t('caseInfo.pseudonym')"
                  density="default"
                  hide-details
                />

                <!-- Diseases -->
                <v-autocomplete
                  v-show="false"
                  v-model="caseStore.caseInfo.diseases"
                  v-model:search="omimSearchQuery"
                  class="pb-3"
                  :items="termsStore.omimTerms"
                  :loading="omimIsLoading"
                  :label="$t('caseInfo.disease')"
                  :item-title="(item) => item.name"
                  :item-value="(item) => item"
                  multiple
                  chips
                  closable-chips
                  deletable-chips
                  :hint="$t('caseInfo.diseaseHint')"
                  persistent-hint
                  @update:search="debouncedOmimFetchTerms"
                />

                <!-- HPO Terms -->
                <v-autocomplete
                  v-model="caseStore.caseInfo.hpoTerms"
                  v-model:search="hpoSearchQuery"
                  class="pb-3"
                  :items="termsStore.hpoTerms"
                  :loading="hpoIsLoading"
                  :label="$t('caseInfo.hpoTerms')"
                  :item-title="(item) => `${item.name} (${item.termId})`"
                  :item-value="(item) => item"
                  :item-props="
                    (item) => ({
                      subtitle: item.definition
                    })
                  "
                  :no-filter="true"
                  multiple
                  chips
                  closable-chips
                  deletable-chips
                  :hint="$t('caseInfo.diseaseHint')"
                  persistent-hint
                  @update:search="debouncedHpoFetchTerms"
                />

                <!-- Inheritance -->
                <v-select
                  v-show="false"
                  v-model="caseStore.caseInfo.inheritance"
                  :label="$t('caseInfo.inheritance')"
                  :items="inheritanceOptions"
                  item-title="text"
                  item-value="value"
                />

                <v-row v-show="false" no-gutters>
                  <v-col cols="6">
                    <!-- Affected Family Members -->
                    <v-switch
                      v-model="caseStore.caseInfo.affectedFamilyMembers"
                      class="pl-3"
                      :label="$t('caseInfo.affectedFamilyMembers')"
                      color="primary"
                      density="compact"
                    />
                  </v-col>
                  <v-col cols="6">
                    <!-- Family Segregation -->
                    <v-switch
                      v-model="caseStore.caseInfo.familySegregation"
                      :label="$t('caseInfo.familySegregation')"
                      color="primary"
                      density="compact"
                    />
                  </v-col>
                </v-row>

                <!-- Sex -->
                <v-select
                  v-show="false"
                  v-model="caseStore.caseInfo.sex"
                  class="pb-3"
                  :label="$t('caseInfo.sex')"
                  :items="sexOptions"
                  item-title="text"
                  item-value="value"
                  hide-details
                />

                <!-- Age of Onset -->
                <v-text-field
                  v-show="false"
                  v-model.number="caseStore.caseInfo.ageOfOnsetMonths"
                  class="pb-3"
                  :label="$t('caseInfo.ageOfOnset')"
                  :rules="[validateAgeOfOnset]"
                />

                <!-- Ethnicity -->
                <v-select
                  v-show="false"
                  v-model="caseStore.caseInfo.ethnicity"
                  :label="$t('caseInfo.ethnicity')"
                  :items="ethnicityOptions"
                  item-title="text"
                  item-value="value"
                />

                <!-- Zygosity -->
                <v-select
                  v-show="false"
                  v-model="caseStore.caseInfo.zygosity"
                  :label="$t('caseInfo.zygosity')"
                  :items="zygosityOptions"
                  item-title="text"
                  item-value="value"
                />

                <!-- Buttons -->
                <v-btn class="ml-2" color="primary" @click="saveChanges">
                  {{ $t('caseInfo.saveChanges') }}
                </v-btn>
                <v-btn class="ml-2" color="primary" @click="emit('clickClose')">
                  {{ $t('caseInfo.closeWindow') }}
                </v-btn>
                <v-btn
                  class="ml-2"
                  color="warning"
                  variant="outlined"
                  @click="deleteCaseInformation"
                >
                  {{ $t('caseInfo.deleteCase') }}
                </v-btn>
              </v-form>
            </v-card-text>
          </v-responsive>
        </v-card>
      </v-col>

      <v-col>
        <v-card>
          <v-responsive min-width="300">
            <v-card-title>{{ $t('caseInfo.cadaRankingTitle') }}</v-card-title>
            <v-card-text>
              <p v-if="!cadaPrioStore.geneRanking?.length" class="text-body-1 pb-3">
                {{ $t('caseInfo.cadaRankingHint') }}
              </p>
              <v-data-table
                :headers="cadaPrioRankingFields as any"
                :items="cadaPrioStore.geneRanking ?? []"
                :items-per-page="10"
                density="compact"
              >
                <template #[`item.geneSymbol`]="{ item }">
                  <router-link
                    :to="{
                      name: 'gene-details',
                      params: { gene: item.hgncId }
                    }"
                    target="_blank"
                  >
                    {{ item.geneSymbol }}
                  </router-link>
                </template>

                <template #[`item.score`]="{ item }">
                  <!-- eslint-disable vue/no-v-html -->
                  <span v-html="roundIt(item.score, 2)" />
                  <!-- eslint-enable -->
                </template>
              </v-data-table>
            </v-card-text>
          </v-responsive>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>
