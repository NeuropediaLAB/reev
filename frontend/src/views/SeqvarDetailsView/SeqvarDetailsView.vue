<!--
This view displays the details for one sequence variants.

As done in all detail views, the component loads the information through
the stores in a function `loadDataToStore`.  This is called both on
mounted and when the props change.

A canonical variant description will be given by the `seqvarDesc` prop.
Optionally, a query parameter `orig` can be given that is the user's
original input which will be displayed rather than the genome variant.

Note that the view first needs to resolve the seqvar description which
may fail in which case the view will display an error.
-->

<script setup lang="ts">
import { type GenomeBuild, guessGenomeBuild } from '@bihealth/reev-frontend-lib/lib/genomeBuilds'
import { type Seqvar } from '@bihealth/reev-frontend-lib/lib/genomicVars'
import { StoreState } from '@bihealth/reev-frontend-lib/stores'
import { useGeneInfoStore } from '@bihealth/reev-frontend-lib/stores/geneInfo'
import { useSeqvarInfoStore } from '@bihealth/reev-frontend-lib/stores/seqvarInfo'
import { computed, defineAsyncComponent, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { useTheme } from 'vuetify'

import FollowVariantButton from '@/components/FollowVariantButton/FollowVariantButton.vue'
import FooterDefault from '@/components/FooterDefault/FooterDefault.vue'
import { resolveSeqvar } from '@/lib/query'
import { scrollToSection } from '@/lib/utils'
import { useCaseInfoStore } from '@/stores/caseInfo'

// Define the async components to use in this view.
const PageHeader = defineAsyncComponent(() => import('@/components/PageHeader/PageHeader.vue'))

const GeneOverviewCard = defineAsyncComponent(
  () => import('@bihealth/reev-frontend-lib/components/GeneOverviewCard/GeneOverviewCard.vue')
)
const GenePathogenicityCard = defineAsyncComponent(
  () =>
    import('@bihealth/reev-frontend-lib/components/GenePathogenicityCard/GenePathogenicityCard.vue')
)
const GeneConditionsCard = defineAsyncComponent(
  () => import('@bihealth/reev-frontend-lib/components/GeneConditionsCard/GeneConditionsCard.vue')
)
const CadaRanking = defineAsyncComponent(() => import('@/components/CadaRanking/CadaRanking.vue'))
const GeneExpressionCard = defineAsyncComponent(
  () => import('@bihealth/reev-frontend-lib/components/GeneExpressionCard/GeneExpressionCard.vue')
)
const GeneClinvarCard = defineAsyncComponent(
  () => import('@bihealth/reev-frontend-lib/components/GeneClinvarCard/GeneClinvarCard.vue')
)
const GeneLiteratureCard = defineAsyncComponent(
  () => import('@bihealth/reev-frontend-lib/components/GeneLiteratureCard/GeneLiteratureCard.vue')
)

const SeqvarClinsigCard = defineAsyncComponent(
  () => import('@/components/SeqvarClinsigCard/SeqvarClinsigCard.vue')
)
const ClinvarsubCard = defineAsyncComponent(
  () => import('@/components/ClinvarsubCard/ClinvarsubCard.vue')
)
const SeqvarBeaconNetworkCard = defineAsyncComponent(
  () =>
    import(
      '@bihealth/reev-frontend-lib/components/SeqvarBeaconNetworkCard/SeqvarBeaconNetworkCard.vue'
    )
)
const SeqvarClinvarCard = defineAsyncComponent(
  () => import('@bihealth/reev-frontend-lib/components/SeqvarClinvarCard/SeqvarClinvarCard.vue')
)
const SeqvarConsequencesCard = defineAsyncComponent(
  () =>
    import(
      '@bihealth/reev-frontend-lib/components/SeqvarConsequencesCard/SeqvarConsequencesCard.vue'
    )
)
const SeqvarFreqsCard = defineAsyncComponent(
  () => import('@bihealth/reev-frontend-lib/components/SeqvarFreqsCard/SeqvarFreqsCard.vue')
)
const SeqvarToolsCard = defineAsyncComponent(
  () => import('@bihealth/reev-frontend-lib/components/SeqvarToolsCard/SeqvarToolsCard.vue')
)
const SeqvarScoresCard = defineAsyncComponent(
  () => import('@bihealth/reev-frontend-lib/components/SeqvarScoresCard/SeqvarScoresCard.vue')
)
const SeqvarVariantValidatorCard = defineAsyncComponent(
  () =>
    import(
      '@bihealth/reev-frontend-lib/components/SeqvarVariantValidatorCard/SeqvarVariantValidatorCard.vue'
    )
)
const GenomeBrowserCard = defineAsyncComponent(
  () => import('@bihealth/reev-frontend-lib/components/GenomeBrowserCard/GenomeBrowserCard.vue')
)

/** Type for this component's props. */
export interface Props {
  /** Description of the seqvar to display for.
   *
   * This will be a canonical hyphen-separated description with a prefix of
   * the genome build, for example `grch37-17-41215920-G-T`.
   */
  seqvarDesc: string
}

/** The component's props; no need for defaults. */
const props = defineProps<Props>()

/** The global Router objects. */
const router = useRouter()
/** The global Route object. */
const route = useRoute()

/** The global theme. */
const theme = useTheme()
const { t } = useI18n()

/** Information about the sequence variant, used to fetch information on load. */
const seqvarInfoStore = useSeqvarInfoStore()
/** Information about the affected gene, used to fetch information on load. */
const geneInfoStore = useGeneInfoStore()
/** Currently active case - for HPO terms. */
const caseStore = useCaseInfoStore()

/** The user's original input from the query, if given. */
const orig = computed<string | undefined>(() => (route.query.orig as string) || undefined)
/** The variant identifier (obj_id) passed to the follow-variant button. */
const objId = computed<string | undefined>(() => {
  const seqvar$ = seqvar.value
  if (seqvar$) {
    return `${seqvar$.genomeBuild}-${seqvar$.chrom}-${seqvar$.pos}-${seqvar$.del}-${seqvar$.ins}`
  } else {
    return undefined
  }
})

/** Component state; resolved seqvar, resolved in `loadDataToStore()`. */
const seqvar = ref<Seqvar | undefined>(undefined)
/** Component state; use for opening sections by default. */
const openedSection = ref<string[]>(['seqvar', 'gene'])
/** Component state; any error message. */
const errorMessage = ref<string>('')
/** Component state; control snackbar display. */
const errSnackbarShow = ref<boolean>(false)
/** Component state; error message for snack bar. */
const errSnackbarMsg = ref<string>('')

/**
 * Handler for `@display-error` event.
 */
const handleDisplayError = async (msg: string) => {
  errSnackbarMsg.value = msg
  errSnackbarShow.value = true
}

/** Return backgorund color for v-main based on current theme. */
const mainBackgroundColor = computed(() => {
  return theme.global.current.value.dark ? 'bg-grey-darken-3' : 'bg-grey-lighten-3'
})

/**
 * Helper that reads the props and initializes the stores.
 *
 * The function will first resolve the sequence variant description
 * and display an error message if this fails.
 */
const loadDataToStore = async () => {
  const query = router.currentRoute.value.query

  // Obtain `?genomeBuild=`, fallback to 'grch37', and obtain as `GenomeBuild`.
  let genomeBuild: GenomeBuild
  try {
    genomeBuild = guessGenomeBuild(query.genomeBuild ?? 'grch37')
  } catch (err) {
    errorMessage.value = String(err)
    return
  }

  // Resolve the seqvar description to a `Seqvar` object, or fail with parsing.
  try {
    seqvar.value = await resolveSeqvar(props.seqvarDesc, genomeBuild)
  } catch (err) {
    errorMessage.value = t('seqvarDetails.invalidSeqvar', {
      desc: props.seqvarDesc,
      err: String(err)
    })
    return
  }

  // Also, resolve the original input of the user so we don't display arbitrary
  // strings.
  if (orig.value) {
    try {
      await resolveSeqvar(orig.value, genomeBuild)
    } catch (err) {
      errorMessage.value = t('seqvarDetails.invalidOrig', { orig: String(orig.value) })
      return
    }
  }

  // Finally, load sequence variant, ACMG rating information, and case info.
  await Promise.all([
    seqvarInfoStore.initialize(seqvar.value).then(() => {
      // If we have gene information, load the gene information.  Otherwise,
      // clear the gene info store.
      if (seqvarInfoStore.geneInfo?.hgnc?.agr) {
        return geneInfoStore.initialize(seqvarInfoStore.geneInfo?.hgnc?.agr, genomeBuild)
      } else {
        geneInfoStore.clearData()
        return Promise.resolve()
      }
    }),
    caseStore.initialize()
  ])
  // Once all data has been loaded, scroll to the given section.
  await scrollToSection(route)
}

/** Locus for the embedded genome browser, e.g. ``17:41215920-41215921``. */
const genomeBrowserLocus = computed<string>(() => {
  const s = seqvarInfoStore.seqvar
  if (!s) {
    return ''
  }
  return `${s.chrom}:${s.pos}-${(s.pos ?? 0) + (s.del?.length ?? 0)}`
})

// When the component is mounted or the search term is changed through
// the router then we need to fetch the variant information from the backend
// through the store.
onMounted(loadDataToStore)
// Watch change of HGNC symbol and hash and update store or scroll to
// selected section.
watch(() => props.seqvarDesc, loadDataToStore)
watch(
  () => route.hash,
  () => scrollToSection(route)
)

/** Data type for `SECTIONS` below. */
interface Section {
  id: string
  title: string
}
/** Sections in the navigation. */
const SECTIONS = computed<{ [key: string]: Section[] }>(() => ({
  SEQVAR: [
    { id: 'seqvar-clinsig', title: t('seqvarClinsig.title') },
    { id: 'seqvar-csq', title: t('seqvarDetails.consequences') },
    { id: 'seqvar-clinvar', title: t('geneDetail.clinvar') },
    { id: 'seqvar-scores', title: t('seqvarDetails.scores') },
    { id: 'seqvar-freqs', title: t('seqvarDetails.frequencies') },
    { id: 'seqvar-genomebrowser', title: t('strucvarDetails.genomeBrowser') },
    { id: 'seqvar-tools', title: t('seqvarDetails.tools') },
    { id: 'seqvar-ga4ghbeacon', title: t('seqvarDetails.beaconNetwork') },
    { id: 'seqvar-variantvalidator', title: t('seqvarDetails.variantValidator') },
    { id: 'seqvar-clinvarsub', title: t('clinvarSub.title') }
  ],
  GENE: [
    { id: 'gene-overview', title: t('geneDetail.overview') },
    { id: 'gene-pathogenicity', title: t('geneDetail.pathogenicity') },
    { id: 'gene-conditions', title: t('geneDetail.conditions') },
    { id: 'gene-expression', title: t('geneDetail.expression') },
    { id: 'gene-clinvar', title: t('geneDetail.clinvar') },
    { id: 'gene-literature', title: t('geneDetail.literature') }
  ]
}))
</script>

<template>
  <v-app>
    <PageHeader />
    <v-main :class="mainBackgroundColor">
      <v-container fluid>
        <v-row>
          <v-col cols="2">
            <div
              v-if="seqvarInfoStore.storeState == StoreState.Active"
              style="position: sticky; top: 20px"
            >
              <v-list v-model:opened="openedSection" density="compact" rounded="lg">
                <FollowVariantButton
                  obj-type="seqvar"
                  :obj-id="objId"
                  :genome-build="seqvar?.genomeBuild"
                  :gene-symbol="seqvarInfoStore?.geneInfo?.hgnc?.symbol"
                  :hgnc-id="geneInfoStore.hgncId"
                />

                <v-list-group value="seqvar">
                  <template #activator="{ props: vProps }">
                    <v-list-item
                      :value="vProps"
                      v-bind="vProps"
                      prepend-icon="mdi-magnify-expand"
                      class="text-no-wrap"
                    >
                      {{ $t('seqvarDetails.variant') }}
                    </v-list-item>
                  </template>

                  <v-list-item
                    v-for="section in SECTIONS.SEQVAR"
                    :id="`${section.id}-nav`"
                    :key="section.id"
                    density="compact"
                    @click="router.push({ hash: `#${section.id}` })"
                  >
                    <v-list-item-title class="text-no-break">
                      {{ section.title }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list-group>

                <template v-if="geneInfoStore.hgncId?.length">
                  <v-list-group value="gene">
                    <template #activator="{ props: vProps }">
                      <v-list-item
                        :value="vProps"
                        prepend-icon="mdi-dna"
                        v-bind="vProps"
                        class="text-no-break"
                      >
                        {{ $t('geneDetail.gene') }}
                        <span class="font-italic">
                          {{
                            seqvarInfoStore?.geneInfo?.hgnc?.symbol ||
                            seqvarInfoStore?.geneInfo?.hgnc?.agr
                          }}
                        </span>
                      </v-list-item>
                    </template>

                    <v-list-item
                      v-for="section in SECTIONS.GENE"
                      :id="`${section.id}-nav`"
                      :key="section.id"
                      density="compact"
                      @click="router.push({ hash: `#${section.id}` })"
                    >
                      <v-list-item-title class="text-no-break">
                        {{ section.title }}
                      </v-list-item-title>
                    </v-list-item>
                  </v-list-group>
                </template>
                <template v-else>
                  <v-list-item prepend-icon="mdi-dna" class="font-italic text-grey-darken-2">
                    {{ $t('seqvarDetails.noGene') }}
                  </v-list-item>
                </template>
              </v-list>
            </div>
          </v-col>

          <v-col cols="10">
            <v-alert v-if="errorMessage?.length" type="warning" class="mb-6">
              <div>
                {{ errorMessage }}
              </div>
              <v-btn
                :to="{ name: 'home' }"
                prepend-icon="mdi-arrow-left-circle-outline"
                class="mt-3"
                variant="outlined"
                color="white"
              >
                {{ $t('common.goHome') }}
              </v-btn>
            </v-alert>

            <div>
              <div class="text-h4 mt-6 mb-3 ml-1">
                {{ $t('seqvarDetails.variantDetails') }}
                <template v-if="orig">
                  <small class="font-italic">
                    {{ orig }}
                  </small>
                </template>
              </div>
              <div id="seqvar-clinsig">
                <SeqvarClinsigCard
                  :seqvar="seqvarInfoStore.seqvar"
                  @error-display="handleDisplayError"
                />
              </div>
              <div id="seqvar-csq" class="mt-3">
                <SeqvarConsequencesCard :consequences="seqvarInfoStore.txCsq" />
              </div>
              <div id="seqvar-clinvar" class="mt-3">
                <SeqvarClinvarCard :clinvar-record="seqvarInfoStore.varAnnos?.clinvar" />
              </div>
              <div id="seqvar-scores" class="mt-3">
                <SeqvarScoresCard :var-annos="seqvarInfoStore.varAnnos" />
              </div>
              <div id="seqvar-freqs" class="mt-3">
                <SeqvarFreqsCard
                  :seqvar="seqvarInfoStore.seqvar"
                  :var-annos="seqvarInfoStore.varAnnos"
                />
              </div>
              <div id="seqvar-genomebrowser" class="mt-3">
                <GenomeBrowserCard
                  :genome-build="seqvar?.genomeBuild"
                  :locus="genomeBrowserLocus"
                />
              </div>
              <div id="seqvar-tools" class="mt-3">
                <SeqvarToolsCard
                  :seqvar="seqvarInfoStore.seqvar"
                  :var-annos="seqvarInfoStore.varAnnos"
                />
              </div>
              <div id="seqvar-ga4ghbeacon" class="mt-3">
                <SeqvarBeaconNetworkCard :seqvar="seqvarInfoStore.seqvar" />
              </div>
              <div id="seqvar-variantvalidator" class="mt-3">
                <SeqvarVariantValidatorCard :seqvar="seqvarInfoStore.seqvar" />
              </div>
              <div id="seqvar-clinvarsub" class="mt-3">
                <ClinvarsubCard :seqvar="seqvarInfoStore.seqvar" />
              </div>
            </div>
            <template v-if="seqvarInfoStore?.geneInfo">
              <div class="text-h4 mt-6 mb-3 ml-1">
                {{ $t('geneDetail.gene') }}
                <small class="font-italic">
                  {{
                    seqvarInfoStore?.geneInfo?.hgnc?.symbol || seqvarInfoStore?.geneInfo?.hgnc?.agr
                  }}
                </small>
              </div>
              <div id="gene-overview">
                <GeneOverviewCard :gene-info="seqvarInfoStore?.geneInfo" />
              </div>
              <div id="gene-pathogenicity" class="mt-3">
                <GenePathogenicityCard :gene-info="seqvarInfoStore?.geneInfo">
                  <CadaRanking :hgnc-id="geneInfoStore.geneInfo?.hgnc!.hgncId" />
                </GenePathogenicityCard>
              </div>
              <div id="gene-conditions" class="mt-3">
                <GeneConditionsCard
                  :gene-info="seqvarInfoStore?.geneInfo"
                  :hpo-terms="seqvarInfoStore.hpoTerms"
                />
              </div>
              <div id="gene-expression" class="mt-3">
                <GeneExpressionCard
                  :gene-symbol="seqvarInfoStore?.geneInfo?.hgnc?.symbol"
                  :expression-records="seqvarInfoStore?.geneInfo?.gtex?.records"
                  :ensembl-gene-id="seqvarInfoStore?.geneInfo?.gtex?.ensemblGeneId"
                />
              </div>
              <div
                v-if="geneInfoStore?.geneClinvar && seqvar?.genomeBuild"
                id="gene-clinvar"
                class="mt-3"
              >
                <GeneClinvarCard
                  :clinvar-per-gene="geneInfoStore.geneClinvar"
                  :transcripts="geneInfoStore.transcripts"
                  :genome-build="seqvar.genomeBuild"
                  :gene-info="geneInfoStore.geneInfo"
                  :per-freq-counts="geneInfoStore?.geneClinvar?.perFreqCounts"
                />
              </div>
              <div id="gene-literature" class="mt-3">
                <GeneLiteratureCard :gene-info="geneInfoStore.geneInfo" collapsible />
              </div>
            </template>
          </v-col>
        </v-row>
        <FooterDefault />
      </v-container>

      <!-- VSnackbar for displaying errors -->
      <v-snackbar v-model="errSnackbarShow" multi-line>
        {{ errSnackbarMsg }}

        <template #actions>
          <v-btn color="red" variant="text" @click="errSnackbarShow = false">
            {{ $t('common.close') }}
          </v-btn>
        </template>
      </v-snackbar>
    </v-main>
  </v-app>
</template>
