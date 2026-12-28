<script setup lang="ts">
import { StoreState } from '@bihealth/reev-frontend-lib/stores'
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import type { CaseVariantObjType } from '@/api/casearchive/types'
import { useCaseInfoStore } from '@/stores/caseInfo'
import { DEFAULT_CASE_INFO } from '@/stores/caseInfo/constants'
import { useCaseArchiveStore } from '@/stores/casearchive'
import { useUserStore } from '@/stores/user'

export interface Props {
  /** The kind of object to follow within the case. */
  objType: CaseVariantObjType
  /** Object identifier: seqvar/strucvar id, or HGNC id for genes. */
  objId?: string | undefined
  /** Genome build of the variant, when known. */
  genomeBuild?: 'grch37' | 'grch38' | undefined
  /** Gene symbol, when known. */
  geneSymbol?: string | undefined
  /** HGNC id, when known. */
  hgncId?: string | undefined
  /** Transcript, when known. */
  transcript?: string | undefined
  /** Label, when known. */
  label?: string | undefined
}

const props = defineProps<Props>()

const { t } = useI18n()
const userStore = useUserStore()
const caseInfoStore = useCaseInfoStore()
const caseArchiveStore = useCaseArchiveStore()

/** Local loading flag while login state and case variants are resolved. */
const loading = ref(true)

/** The followed variant matching this object, if any. */
const followedVariant = computed(() =>
  caseArchiveStore.variants.find((v) => v.obj_id === props.objId && v.obj_type === props.objType)
)
/** Whether this object is already followed within the current case. */
const isFollowed = computed(() => followedVariant.value !== undefined)
/**
 * Whether the user has a real case to follow into.
 *
 * The case info store keeps a placeholder id (`DEFAULT_CASE_INFO.id`) while no
 * case is stored yet, so a plain truthiness check would be a false positive.
 */
const hasCase = computed(() => {
  const id = caseInfoStore.caseInfo?.id
  return Boolean(id) && id !== DEFAULT_CASE_INFO.id
})

onMounted(async () => {
  await userStore.initialize()
  if (userStore.currentUser) {
    // Resolve the case first so the archive API is only hit when there is one.
    await caseInfoStore.initialize()
    if (hasCase.value) {
      await caseArchiveStore.loadVariants()
    }
  }
  loading.value = false
})

/** Follow or unfollow this object within the current case. */
const toggleFollow = async () => {
  if (props.objId === undefined) {
    return
  }
  if (isFollowed.value && followedVariant.value) {
    await caseArchiveStore.unfollowVariant(followedVariant.value.id)
  } else {
    await caseArchiveStore.followVariant({
      obj_type: props.objType,
      obj_id: props.objId,
      genome_build: props.genomeBuild ?? null,
      gene_symbol: props.geneSymbol ?? null,
      hgnc_id: props.hgncId ?? null,
      transcript: props.transcript ?? null,
      label: props.label ?? null,
      follow: true
    })
  }
}
</script>

<template>
  <v-skeleton-loader v-if="loading || objId === undefined" type="list-item" />
  <v-list-item v-else-if="!userStore.currentUser" class="text-caption">
    {{ t('followVariantButton.loginHint') }}
  </v-list-item>
  <v-list-item v-else-if="!hasCase" class="text-caption">
    {{ t('followVariantButton.noCaseHint') }}
  </v-list-item>
  <v-list-item v-else-if="caseArchiveStore.storeState === StoreState.Error" class="text-caption">
    {{ caseArchiveStore.message || t('followVariantButton.errorHint') }}
  </v-list-item>
  <v-list-item
    v-else
    :prepend-icon="isFollowed ? 'mdi-eye-check' : 'mdi-eye-arrow-up'"
    @click="toggleFollow()"
  >
    {{ isFollowed ? t('followVariantButton.following') : t('followVariantButton.follow') }}
  </v-list-item>
</template>
