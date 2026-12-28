<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'

import type { CaseVariant, ReanalysisAlert } from '@/api/casearchive/types'
import { useCaseArchiveStore } from '@/stores/casearchive'

const caseArchiveStore = useCaseArchiveStore()

/** Whether the "data versions" dialog is shown. */
const showDataVersionsDialog = ref(false)
/** Whether the "re-analysis runs" dialog is shown. */
const showRunsDialog = ref(false)
/** Open the re-analysis runs dialog and (re)load the runs. */
const openRunsDialog = () => {
  showRunsDialog.value = true
  caseArchiveStore.loadRuns()
}
/** Which variant's ACMG history is expanded. */
const expandedHistory: Record<string, boolean> = reactive({})
/** Variant currently being re-analysed. */
const busyVariant = ref<string | null>(null)
/** Whether a case-wide re-analysis is running. */
const busyCase = ref(false)
/** HGVS typed by the user to follow a variant. */
const hgvsInput = ref('')
/** Genome build used to resolve the HGVS. */
const hgvsBuild = ref<'grch37' | 'grch38'>('grch38')
/** Optional gene symbol typed by the user. */
const hgvsGene = ref('')
/** Whether an HGVS variant is being added. */
const busyHgvs = ref(false)

/** Follow the variant typed as HGVS; the backend resolves it with dotty. */
const addHgvs = async () => {
  const value = hgvsInput.value.trim()
  if (value === '') {
    return
  }
  busyHgvs.value = true
  try {
    const created = await caseArchiveStore.followHgvs({
      hgvs: value,
      genome_build: hgvsBuild.value,
      gene_symbol: hgvsGene.value.trim() || null
    })
    if (created) {
      hgvsInput.value = ''
      hgvsGene.value = ''
    }
  } finally {
    busyHgvs.value = false
  }
}

/** Variant id for which history has been requested. */
const loadHistoryFor = async (variant: CaseVariant) => {
  if (!expandedHistory[variant.id]) {
    await caseArchiveStore.loadHistory(variant.id)
  }
  expandedHistory[variant.id] = !expandedHistory[variant.id]
}

/** Follow / unfollow a variant. */
const toggleFollow = async (variant: CaseVariant) => {
  await caseArchiveStore.updateVariant(variant.id, { follow: !variant.follow })
}

/** Re-analyse a single variant. */
const reanalyze = async (variant: CaseVariant) => {
  busyVariant.value = variant.id
  try {
    await caseArchiveStore.reanalyzeVariant(variant.id)
  } finally {
    busyVariant.value = null
  }
}

/** Re-analyse the whole case. */
const reanalyzeAll = async () => {
  busyCase.value = true
  try {
    await caseArchiveStore.reanalyzeCase()
  } finally {
    busyCase.value = false
  }
}

/** Map an ACMG class string to a chip color. */
const classColor = (acmgClass: string): string => {
  const lowered = acmgClass.toLowerCase()
  if (lowered.includes('pathogenic') && !lowered.includes('likely')) return 'red'
  if (lowered.includes('likely pathogenic')) return 'orange'
  if (lowered.includes('benign') && !lowered.includes('likely')) return 'green'
  if (lowered.includes('likely benign')) return 'lime'
  return 'grey'
}

/** Human-readable date. */
const fmtDate = (iso: string | null): string => (iso ? new Date(iso).toLocaleString() : '–')

/** Unread alerts sorted newest first. */
const unreadAlerts = computed<ReanalysisAlert[]>(() =>
  caseArchiveStore.alerts.filter((alert) => alert.read_at === null)
)

/** Find a variant by id, for alert display. */
const variantLabel = (variantId: string): string => {
  const variant = caseArchiveStore.variants.find((v) => v.id === variantId)
  return variant ? variantLabelOf(variant) : variantId
}

/** Short display label of a variant. */
const variantLabelOf = (variant: CaseVariant): string =>
  variant.label || variant.gene_symbol || variant.obj_id

onMounted(async () => {
  await caseArchiveStore.initialize()
  if (caseArchiveStore.storeState === 'active') {
    await caseArchiveStore.loadDataVersions()
  }
})
</script>

<template>
  <v-card class="mx-auto pa-4 pb-8 mt-3">
    <v-card-title>
      {{ $t('profileView.caseArchive') }}
      <v-badge
        v-if="caseArchiveStore.nAlertsUnread > 0"
        :content="String(caseArchiveStore.nAlertsUnread)"
        color="warning"
        inline
      />
    </v-card-title>
    <v-card-text>
      <v-alert v-if="caseArchiveStore.message" type="error" density="compact">
        {{ caseArchiveStore.message }}
      </v-alert>

      <template v-if="caseArchiveStore.storeState === 'active'">
        <!-- Summary line -->
        <div class="d-flex flex-wrap ga-3 align-center mb-4">
          <v-chip variant="tonal" prepend-icon="mdi-dna">
            {{
              $t('caseArchiveCard.summary.variants', {
                count: caseArchiveStore.summary?.n_variants ?? caseArchiveStore.variants.length
              })
            }}
          </v-chip>
          <v-chip variant="tonal" prepend-icon="mdi-eye">
            {{
              $t('caseArchiveCard.summary.followed', {
                count: caseArchiveStore.summary?.n_followed ?? '–'
              })
            }}
          </v-chip>
          <v-chip
            v-for="(count, acmgClass) in caseArchiveStore.summary?.by_class ?? {}"
            :key="acmgClass"
            variant="tonal"
            :color="classColor(String(acmgClass))"
          >
            {{ acmgClass }}: {{ count }}
          </v-chip>
          <v-chip
            v-if="caseArchiveStore.nAlertsUnread > 0"
            variant="tonal"
            color="warning"
            prepend-icon="mdi-bell"
          >
            {{
              $t('caseArchiveCard.summary.unreadAlerts', { count: caseArchiveStore.nAlertsUnread })
            }}
          </v-chip>
          <v-chip
            v-if="caseArchiveStore.summary?.last_run"
            variant="tonal"
            prepend-icon="mdi-refresh"
          >
            {{
              $t('caseArchiveCard.summary.lastRun', {
                date: fmtDate(caseArchiveStore.summary.last_run.started_at),
                changed: caseArchiveStore.summary.last_run.n_changed
              })
            }}
          </v-chip>
          <v-spacer />
          <v-btn
            prepend-icon="mdi-refresh"
            color="primary"
            variant="tonal"
            rounded="sm"
            :loading="busyCase"
            @click="reanalyzeAll"
          >
            {{ $t('caseArchiveCard.reanalyzeCase') }}
          </v-btn>
          <v-btn
            prepend-icon="mdi-database"
            variant="text"
            rounded="sm"
            @click="showDataVersionsDialog = true"
          >
            {{ $t('caseArchiveCard.dataVersions') }}
          </v-btn>
          <v-btn prepend-icon="mdi-history" variant="text" rounded="sm" @click="openRunsDialog">
            {{ $t('caseArchiveCard.runsHistory') }}
          </v-btn>
        </div>

        <!-- Add a variant by HGVS -->
        <v-row dense class="mb-4 align-center">
          <v-col cols="12" md="6">
            <v-text-field
              v-model="hgvsInput"
              :label="$t('caseArchiveCard.hgvs.label')"
              placeholder="NM_004992.4:c.397C>T p.(Arg133Cys)"
              prepend-inner-icon="mdi-dna"
              variant="outlined"
              density="compact"
              hide-details
              @keyup.enter="addHgvs"
            />
          </v-col>
          <v-col cols="6" md="2">
            <v-select
              v-model="hgvsBuild"
              :items="['grch38', 'grch37']"
              :label="$t('caseArchiveCard.hgvs.build')"
              variant="outlined"
              density="compact"
              hide-details
            />
          </v-col>
          <v-col cols="6" md="2">
            <v-text-field
              v-model="hgvsGene"
              :label="$t('caseArchiveCard.hgvs.gene')"
              variant="outlined"
              density="compact"
              hide-details
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-btn
              block
              color="primary"
              variant="tonal"
              prepend-icon="mdi-plus"
              :loading="busyHgvs"
              @click="addHgvs"
            >
              {{ $t('caseArchiveCard.hgvs.follow') }}
            </v-btn>
          </v-col>
        </v-row>

        <!-- Unread alerts -->
        <v-card v-if="unreadAlerts.length" variant="tonal" color="warning" class="mb-4">
          <v-card-title class="text-subtitle-1">{{
            $t('caseArchiveCard.alerts.title')
          }}</v-card-title>
          <v-list density="compact" bg-color="transparent">
            <v-list-item v-for="alert in unreadAlerts" :key="alert.id">
              <template #prepend>
                <v-icon>mdi-alert-circle-outline</v-icon>
              </template>
              <v-list-item-title>
                {{ variantLabel(alert.case_variant) }}: {{ alert.old_class ?? '?' }} →
                <v-chip :color="classColor(alert.new_class)" size="small" variant="flat">
                  {{ alert.new_class }}
                </v-chip>
              </v-list-item-title>
              <v-list-item-subtitle v-if="alert.message">{{ alert.message }}</v-list-item-subtitle>
              <template #append>
                <v-btn
                  size="small"
                  variant="text"
                  prepend-icon="mdi-check"
                  @click="caseArchiveStore.markAlertRead(alert.id)"
                >
                  {{ $t('caseArchiveCard.alerts.markRead') }}
                </v-btn>
              </template>
            </v-list-item>
          </v-list>
        </v-card>

        <!-- Followed variants -->
        <v-table v-if="caseArchiveStore.variants.length" density="compact">
          <thead>
            <tr>
              <th>{{ $t('seqvarDetails.variant') }}</th>
              <th>{{ $t('geneDetail.gene') }}</th>
              <th>{{ $t('caseArchiveCard.table.label') }}</th>
              <th>{{ $t('caseArchiveCard.table.latestAcmg') }}</th>
              <th>{{ $t('caseArchiveCard.table.lastAnalysed') }}</th>
              <th>{{ $t('caseArchiveCard.table.followed') }}</th>
              <th>{{ $t('profileOrgs.actions') }}</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="variant in caseArchiveStore.variants" :key="variant.id">
              <tr>
                <td>
                  <RouterLink :to="{ name: 'seqvar-details', params: { seqvar: variant.obj_id } }">
                    {{ variant.obj_id }}
                  </RouterLink>
                </td>
                <td>{{ variant.gene_symbol ?? '–' }}</td>
                <td>{{ variant.label ?? '–' }}</td>
                <td>
                  <v-chip
                    v-if="variant.latest"
                    :color="classColor(variant.latest.acmg_class)"
                    size="small"
                    variant="tonal"
                  >
                    {{ variant.latest.acmg_class }}
                  </v-chip>
                  <span v-else>–</span>
                </td>
                <td>{{ fmtDate(variant.last_analyzed_at) }}</td>
                <td>
                  <v-switch
                    :model-value="variant.follow"
                    density="compact"
                    hide-details
                    color="primary"
                    @update:model-value="toggleFollow(variant)"
                  />
                </td>
                <td>
                  <v-btn
                    size="small"
                    variant="text"
                    :icon="expandedHistory[variant.id] ? 'mdi-chevron-up' : 'mdi-history'"
                    @click="loadHistoryFor(variant)"
                  />
                  <v-btn
                    size="small"
                    variant="text"
                    icon="mdi-refresh"
                    :loading="busyVariant === variant.id"
                    @click="reanalyze(variant)"
                  />
                  <v-btn
                    size="small"
                    variant="text"
                    icon="mdi-delete"
                    @click="caseArchiveStore.unfollowVariant(variant.id)"
                  />
                </td>
              </tr>
              <tr v-if="expandedHistory[variant.id]">
                <td colspan="7" class="bg-grey-lighten-4">
                  <div class="text-subtitle-2 mb-2">{{ $t('caseArchiveCard.history.title') }}</div>
                  <v-timeline v-if="caseArchiveStore.history[variant.id]?.length" density="compact">
                    <v-timeline-item
                      v-for="assessment in caseArchiveStore.history[variant.id]"
                      :key="assessment.id"
                      :dot-color="classColor(assessment.acmg_class)"
                      size="small"
                    >
                      <div>
                        <v-chip :color="classColor(assessment.acmg_class)" size="small">
                          {{ assessment.acmg_class }}
                        </v-chip>
                        <span class="ml-2 text-caption">
                          {{ fmtDate(assessment.created_at) }} · {{ assessment.source }} ·
                          {{ assessment.engine_version }}
                          <v-chip v-if="assessment.is_conflicting" size="x-small" color="orange">
                            {{ $t('caseArchiveCard.history.conflicting') }}
                          </v-chip>
                        </span>
                      </div>
                    </v-timeline-item>
                  </v-timeline>
                  <div v-else class="text-caption">{{ $t('caseArchiveCard.history.empty') }}</div>
                </td>
              </tr>
            </template>
          </tbody>
        </v-table>
        <div v-else class="text-body-2 text-grey">
          {{ $t('caseArchiveCard.emptyState') }}
        </div>
      </template>
      <div v-else-if="caseArchiveStore.storeState === 'loading'" class="text-body-2 text-grey">
        {{ $t('caseArchiveCard.loading') }}
      </div>
    </v-card-text>
  </v-card>

  <!-- Data versions dialog -->
  <v-dialog v-model="showDataVersionsDialog" max-width="560">
    <v-card>
      <v-card-title>{{ $t('caseArchiveCard.dataVersionsDialog.title') }}</v-card-title>
      <v-card-text>
        <v-table v-if="caseArchiveStore.dataVersions.length" density="compact">
          <thead>
            <tr>
              <th>{{ $t('caseArchiveCard.dataVersionsDialog.source') }}</th>
              <th>{{ $t('caseArchiveCard.dataVersionsDialog.version') }}</th>
              <th>{{ $t('caseArchiveCard.dataVersionsDialog.firstSeen') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="dataVersion in caseArchiveStore.dataVersions" :key="dataVersion.id">
              <td>{{ dataVersion.source }}</td>
              <td>{{ dataVersion.version }}</td>
              <td>{{ fmtDate(dataVersion.first_seen_at) }}</td>
            </tr>
          </tbody>
        </v-table>
        <div v-else class="text-caption">{{ $t('caseArchiveCard.dataVersionsDialog.empty') }}</div>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn @click="showDataVersionsDialog = false">{{ $t('common.close') }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <!-- Re-analysis runs history dialog -->
  <v-dialog v-model="showRunsDialog" max-width="720">
    <v-card>
      <v-card-title>{{ $t('caseArchiveCard.runsDialog.title') }}</v-card-title>
      <v-card-text>
        <v-table v-if="caseArchiveStore.runs.length" density="compact">
          <thead>
            <tr>
              <th>{{ $t('caseArchiveCard.runsDialog.startedAt') }}</th>
              <th>{{ $t('caseArchiveCard.runsDialog.trigger') }}</th>
              <th>{{ $t('caseArchiveCard.runsDialog.status') }}</th>
              <th>{{ $t('caseArchiveCard.runsDialog.variants') }}</th>
              <th>{{ $t('caseArchiveCard.runsDialog.changed') }}</th>
              <th>{{ $t('caseArchiveCard.runsDialog.failed') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="run in caseArchiveStore.runs" :key="run.id">
              <td>{{ fmtDate(run.started_at) }}</td>
              <td>{{ run.trigger }}</td>
              <td>
                <v-chip
                  :color="
                    run.status === 'success'
                      ? 'success'
                      : run.status === 'failed'
                        ? 'error'
                        : 'grey'
                  "
                  size="small"
                  variant="tonal"
                >
                  {{ run.status }}
                </v-chip>
              </td>
              <td>{{ run.n_variants }}</td>
              <td>{{ run.n_changed }}</td>
              <td>{{ run.n_failed }}</td>
            </tr>
          </tbody>
        </v-table>
        <div v-else class="text-caption">{{ $t('caseArchiveCard.runsDialog.empty') }}</div>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn @click="showRunsDialog = false">{{ $t('common.close') }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
