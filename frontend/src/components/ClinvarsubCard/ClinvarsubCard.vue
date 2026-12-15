<!--
ClinVar submission of seqvars/strucvars.
-->
<script setup lang="ts">
import CollapsibleCard from '@bihealth/reev-frontend-lib/components/CollapsibleCard/CollapsibleCard.vue'
import DocsLink from '@bihealth/reev-frontend-lib/components/DocsLink/DocsLink.vue'
import { type Seqvar, type Strucvar } from '@bihealth/reev-frontend-lib/lib/genomicVars'
import { StoreState } from '@bihealth/reev-frontend-lib/stores'
import { useVuelidate } from '@vuelidate/core'
import { helpers, integer, minValue, required } from '@vuelidate/validators'
import _ from 'lodash'
import { computed, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import {
  AffectedStatus,
  AlleleOrigin,
  Assembly,
  CitationDb,
  ClinicalSignificanceDescription,
  CollectionMethod,
  ModeOfInheritance,
  RecordStatus,
  ReleaseStatus,
  StructVarMethodType,
  type SubmissionClinicalFeature,
  type SubmissionCondition,
  type SubmissionContainer,
  type SubmissionVariant,
  VariantPresence,
  VariantType
} from '@/api/clinvarsub'
import { type SubmittingOrgRead } from '@/api/clinvarsub'
import { strucvarEnd } from '@/lib/utils'
import { useClinvarsubStore } from '@/stores/clinvarsub'
import { useTermsStore } from '@/stores/terms'
import { useUserStore } from '@/stores/user'

import ClinvarsubThreadList from './ClinvarsubThreadList.vue'

/** Define component's props. */
const props = defineProps<{
  /** Seqvar to use for submission. */
  seqvar?: Seqvar
  /** Strucvar to use for submission. */
  strucvar?: Strucvar
}>()

/** Primary variant description as inferred from the props. */
const primaryVariantDesc = computed<string | undefined>(() => {
  if (props.seqvar) {
    const { genomeBuild, chrom, pos, del, ins } = props.seqvar
    return `${genomeBuild}-${chrom}-${pos}-${del}-${ins}`
  } else if (props.strucvar) {
    const { svType, genomeBuild, chrom, start } = props.strucvar
    return `${svType}-${genomeBuild}-${chrom}-${start}-${strucvarEnd(props.strucvar)}`
  } else {
    return ''
  }
})

/** Store with the user information, for checking login information. */
const userStore = useUserStore()

const { t } = useI18n()

// -- clinvarsub store ---------------------------------------------------------

/** Store with ClinVar submission related information. */
const clinvarsubStore = useClinvarsubStore()

/** Initialize the store an load the data for the current variant. */
const loadStoreData = async () => {
  await clinvarsubStore.initialize()
  await clinvarsubStore.loadSubmissionThreads(primaryVariantDesc.value)
}

// Ensure the store is initialized when the card is mounted.
onMounted(() => Promise.all([userStore.initialize(), loadStoreData()]))
// Handle changes to the variant.
watch(() => [props.seqvar, props.strucvar], loadStoreData)

/** The currently selected submitting org from prepareModelState (see below). */
const currSubmittingOrg = computed<SubmittingOrgRead | undefined>(() => {
  const submittingOrgId = prepareModelState.value.submittingorgId
  if (submittingOrgId === undefined) {
    return undefined
  } else {
    return clinvarsubStore.submittingOrgs[submittingOrgId]
  }
})

// -- submission threads editor ------------------------------------------------

/** State of the submission thread display. */
enum Display {
  /** Display thread list (if any) */
  List,
  /** Display stepper to create a new submission thread. */
  Stepper
}

/** Enumeration for the thread creation. */
enum Steps {
  /** Select the submitting organization, enter operation, SCV. */
  Prepare = 'Prepare',
  /** Enter the variant details. */
  DataEntry = 'Enter Data',
  /** Review the submission. */
  Review = 'Review & Submit'
}

/** Component state; Current step. */
const currentStep = ref<number>(1)
/** Component state; current display state. */
const display = ref<Display>(Display.List)

/** Interface for editing in preparation step. */
interface PrepareModel {
  /** Submitting oragnisation UUID. */
  submittingorgId: string | undefined
  /** Whether the user has an SCV. */
  hasScv: boolean
  /** Whether the user wants to update/create or delete. */
  desiredPresence: VariantPresence
  /** Selected SCV. */
  scv: string | undefined
}
/** Default state of preparation step. */
const prepareModelStateDefaults: PrepareModel = {
  submittingorgId: undefined,
  hasScv: false,
  desiredPresence: VariantPresence.Present,
  scv: undefined
}
/** Current state of preparation step. */
const prepareModelState = ref<PrepareModel>(structuredClone(prepareModelStateDefaults))
/** Localized labels for the stepper items. */
const stepItems = computed(() => [
  t('clinvarSub.stepPrepare'),
  t('clinvarSub.stepDataEntry'),
  t('clinvarSub.stepReview')
])
/** Rules for the prepare model state. */
const prepareModelRules = {
  scv: {
    required: helpers.withMessage(
      t('clinvarSub.scvRequiredMsg'),
      (value: string | undefined): boolean => !prepareModelState.value.hasScv || !!value
    ),
    mustBeValid: helpers.withMessage(t('clinvarSub.invalidScvMsg'), (value: string): boolean => {
      if (!prepareModelState.value.hasScv) {
        return true
      } else {
        return !helpers.req(value) || value.match(/^SCV[0-9]{9,9}$/) !== null
      }
    })
  }
}
/** Vuelidate instance for `prepareModel`. */
const v$prepareModel = useVuelidate<PrepareModel>(prepareModelRules, prepareModelState)

/** Select the first submitting org from the store as currently selected. */
const selectFirstSubmittingOrg = () => {
  const submittingOrgs = Object.values(clinvarsubStore.submittingOrgs)
  if (submittingOrgs.length > 0) {
    prepareModelState.value.submittingorgId = submittingOrgs[0].id
  }
}
// Select the first submitting org when mounted.
onMounted(selectFirstSubmittingOrg)
// Select the first submitting org when the submitting orgs are reloaded
watch(() => clinvarsubStore.storeState, selectFirstSubmittingOrg)

/** Interface for creationg and update of submissions. */
interface CreateUpdateModel {
  // -- clinical significance ---------------------------------------------------

  /** Clinical significance description. */
  clinicalSignificanceDescription: ClinicalSignificanceDescription
  /** Optional comment. */
  comment?: string
  /** Date of last evaluation. */
  dateLastEvaluated: string
  /** Mode of inheritance. */
  modeOfInheritance: ModeOfInheritance

  // -- patient-related --------------------------------------------------------

  /** Condition set. */
  caseCondition?: SubmissionCondition
  /** Patient information. */
  caseAffectedStatus: AffectedStatus
  /** Allele origin. */
  caseAlleleOrigin: AlleleOrigin
  /** Collection method. */
  caseCollectionMethod: CollectionMethod
  /** Clinical features. */
  caseClinicalFeatures: SubmissionClinicalFeature[]

  // -- strucvar-related -------------------------------------------------------

  /** Observed copy number (for form: as string). */
  copyNumber: string
  /** Reference copy number (for form: as string). */
  referenceCopyNumber: string
  /** Method for structural variant calling. */
  structVarMethod: StructVarMethodType | null
}
/** Default value for the create/update model. */
const createDefaultModelStateDefault: CreateUpdateModel = {
  // -- clinical significance ---------------------------------------------------

  clinicalSignificanceDescription: ClinicalSignificanceDescription.UncertainSignificance,
  comment: undefined,
  dateLastEvaluated: new Date().toISOString().slice(0, 10),
  modeOfInheritance: ModeOfInheritance.UnknownMechanism,

  // -- patient-related --------------------------------------------------------

  caseCondition: undefined,
  caseAffectedStatus: AffectedStatus.Yes,
  caseAlleleOrigin: AlleleOrigin.Germline,
  caseCollectionMethod: CollectionMethod.ClinicalTesting,
  caseClinicalFeatures: [],

  // -- strucvar-related -------------------------------------------------------

  copyNumber: '',
  referenceCopyNumber: '',
  structVarMethod: null
}
/** The model for the create/update data. */
const createUpdateModelState = ref<CreateUpdateModel>(
  structuredClone(createDefaultModelStateDefault)
)
/** Rules for the prepare model state. */
const createUpdateModelRules = {
  dateLastEvaluated: {
    required,
    mustBeValid: helpers.withMessage(
      t('clinvarSub.invalidDateMsg'),
      (value: string): boolean => !helpers.req(value) || !isNaN(Date.parse(value))
    )
  },
  referenceCopyNumber: {
    integer,
    minValue: minValue(0)
  },
  copyNumber: {
    integer,
    minValue: minValue(0)
  }
}
/** Vuelidate instance for `createUpdateModel`. */
const v$createUpdateModel = useVuelidate<CreateUpdateModel>(
  createUpdateModelRules,
  createUpdateModelState
)

/** Store to use for querying HPO/OMIM terms. */
const termsStore = useTermsStore()
/** Model for entering the diseases search query. */
const omimSearchQuery = ref<string>('')
/** Whether the search query for diseases is running. */
const omimIsLoading = ref<boolean>(false)
/** Debounced search for OMIM terms. */
const debouncedOmimFetchTerms = _.debounce(async (query: string) => {
  if (!query) return
  omimIsLoading.value = true
  try {
    await termsStore.fetchOmimTerms(query)
  } finally {
    omimIsLoading.value = false
  }
}, 250)
/** Model for entering the clinical features search query. */
const hpoSearchQuery = ref<string>('')
/** Whether the search query for clinical features is running. */
const hpoIsLoading = ref<boolean>(false)
/** Debounced search for OMIM terms. */
const debouncedHpoFetchTerms = _.debounce(async (query: string) => {
  if (!query) return
  omimIsLoading.value = true
  try {
    await termsStore.fetchHpoTerms(query)
  } finally {
    omimIsLoading.value = false
  }
}, 250)

/** Construct a `SubmissionVariant` for a seqvar/ */
const constructSeqvarVariant = (seqvar: Seqvar): SubmissionVariant => {
  const { genomeBuild, chrom, pos, del, ins } = seqvar
  const assembly = genomeBuild === 'grch37' ? Assembly.Grch37 : Assembly.Grch38
  return {
    chromosome_coordinates: {
      assembly,
      chromosome: chrom,
      start: pos,
      reference_allele: del,
      alternate_allele: ins
    }
  }
}

/** Construct a `SubmissionVariant` for a strucvar/ */
const constructStrucvarVariant = (
  strucvar: Strucvar,
  model: CreateUpdateModel
): SubmissionVariant => {
  const { svType, genomeBuild, chrom, start } = strucvar
  const assembly = genomeBuild === 'grch37' ? Assembly.Grch37 : Assembly.Grch38
  let referenceCopyNumber: number | undefined = undefined
  if (model.referenceCopyNumber !== undefined) {
    referenceCopyNumber = parseInt(model.referenceCopyNumber)
  }
  let variantType: VariantType | undefined
  switch (svType) {
    case 'DEL':
      variantType = VariantType.Deletion
      break
    case 'DUP':
      variantType = VariantType.Duplication
      break
    default:
      throw new Error(`Unknown SV type: ${svType}`)
  }
  return {
    chromosome_coordinates: {
      assembly,
      chromosome: chrom,
      start,
      stop: strucvarEnd(strucvar)
    },
    copy_number: model.copyNumber,
    reference_copy_number: referenceCopyNumber,
    variant_type: variantType
  }
}

/** Construct a `SubmissionContainer` for a creation. */
const constructCreateUpdatePayload = (
  prepareModel: PrepareModel,
  createUpdateModel: CreateUpdateModel
): SubmissionContainer => {
  const modelCopy: CreateUpdateModel = structuredClone(createUpdateModel)
  let submissionVariant: SubmissionVariant
  if (props.seqvar) {
    submissionVariant = constructSeqvarVariant(props.seqvar)
  } else if (props.strucvar) {
    submissionVariant = constructStrucvarVariant(props.strucvar, createUpdateModel)
  } else {
    throw new Error('Attempt to construct payload without seqvar or strucvar')
  }

  return {
    assertion_criteria: {
      db: CitationDb.Pubmed,
      id: '25741868' // ACMG 2015
    },
    clinvar_submission: [
      {
        clinical_significance: {
          clinical_significance_description: modelCopy.clinicalSignificanceDescription,
          comment: modelCopy.comment,
          date_last_evaluated: modelCopy.dateLastEvaluated,
          mode_of_inheritance: modelCopy.modeOfInheritance
        },
        condition_set: {
          condition: modelCopy.caseCondition
            ? [modelCopy.caseCondition]
            : [{ name: 'not provided' }]
        },
        observed_in: [
          {
            affected_status: modelCopy.caseAffectedStatus,
            allele_origin: modelCopy.caseAlleleOrigin,
            collection_method: modelCopy.caseCollectionMethod,
            clinical_features: modelCopy.caseClinicalFeatures
          }
        ],
        record_status: prepareModel.scv === undefined ? RecordStatus.Novel : RecordStatus.Update,
        clinvar_accession: prepareModel.scv,
        variant_set: {
          variant: [submissionVariant]
        }
      }
    ],
    clinvar_submission_release_status: ReleaseStatus.Public
  }
}
/** Interface for deletion of submissions. */
interface DeleteModel {
  /** Optional free-text reason. */
  reason?: string
}
/** The model for the create/update data. */
const deleteModel = ref<DeleteModel>({})

/** Construct a `SubmissionContainer` given an accession and reason. */
const constructDeletePayload = (
  prepareModel: PrepareModel,
  deleteModel: DeleteModel
): SubmissionContainer => ({
  clinvar_deletion: {
    accession_set: [
      {
        accession: prepareModel.scv ?? 'UNDEFINED',
        reason: deleteModel.reason
      }
    ]
  }
})

/** Handler for click on "cancel". */
const onClickCancel = async () => {
  display.value = Display.List
  currentStep.value = 1
  prepareModelState.value = structuredClone(prepareModelStateDefaults)
  createUpdateModelState.value = structuredClone(createDefaultModelStateDefault)
}
/** Handler for click on "previous". */
const onClickPrevious = async () => {
  const currentStep$ = Object.values(Steps)[currentStep.value - 1]
  switch (currentStep$) {
    case Steps.Prepare:
      console.error('unreachable')
      break
    case Steps.DataEntry:
      if (!(await v$createUpdateModel.value.$validate())) {
        v$createUpdateModel.value.$touch()
      } else {
        currentStep.value = Object.values(Steps).indexOf(Steps.Prepare) + 1
      }
      break
    case Steps.Review:
      currentStep.value = Object.values(Steps).indexOf(Steps.DataEntry) + 1
      break
  }
}
/** Handler for click on "next". */
const onClickNext = async () => {
  const currentStep$ = Object.values(Steps)[currentStep.value - 1]
  switch (currentStep$) {
    case Steps.Prepare:
      if (!(await v$prepareModel.value.$validate())) {
        v$prepareModel.value.$touch()
      } else {
        currentStep.value = Object.values(Steps).indexOf(Steps.DataEntry) + 1
      }
      break
    case Steps.DataEntry:
      if (!(await v$createUpdateModel.value.$validate())) {
        v$createUpdateModel.value.$touch()
      } else {
        currentStep.value = Object.values(Steps).indexOf(Steps.Review) + 1
      }
      break
    case Steps.Review:
      console.error('unreachable')
      break
  }
}

/** Component state; whether the submission is currently running. */
const isSubmitting = ref<boolean>(false)
/** Whether to display the alert. */
const messageType = ref<'success' | 'error'>('success')
/** Any error message to display to the user. */
const messageText = ref<string>('')

/** Handler for "Submit Create/Update/Delete Request". */
const onSubmitRequest = async () => {
  isSubmitting.value = true
  // Construct appropriate payload.
  let payload: SubmissionContainer
  if (prepareModelState.value.desiredPresence == VariantPresence.Absent) {
    payload = constructDeletePayload(prepareModelState.value, deleteModel.value)
  } else {
    payload = constructCreateUpdatePayload(prepareModelState.value, createUpdateModelState.value)
  }
  // Attempt to create the new submission and handle error and success.
  try {
    await clinvarsubStore.createSubmissionThread(
      prepareModelState.value.submittingorgId!,
      primaryVariantDesc.value!,
      prepareModelState.value.scv,
      prepareModelState.value.scv ? VariantPresence.Present : VariantPresence.Absent,
      prepareModelState.value.desiredPresence,
      payload
    )
    messageType.value = 'success'
    messageText.value = t('clinvarSub.submitSaved')
  } catch (err) {
    messageType.value = 'error'
    messageText.value = t('clinvarSub.somethingWentWrong', { err: String(err) })
  } finally {
    isSubmitting.value = false
  }
  if (messageType.value === 'success') {
    await onClickCancel()
  }
}
</script>

<template>
  <CollapsibleCard class="mt-3">
    <template #title>
      {{ $t('clinvarSub.title') }}
      <DocsLink anchor="clinvar-submission" />
      <template v-if="display !== Display.List">
        <v-btn
          class="float-right px-3 py-1 mr-3"
          variant="outlined"
          rounded="xs"
          prepend-icon="mdi-close-box-outline"
          @click="onClickCancel()"
        >
          {{ $t('clinvarSub.cancel') }}
        </v-btn>
      </template>
      <template
        v-else-if="
          display === Display.List &&
          Object.keys(clinvarsubStore.submittingOrgs).length !== 0 &&
          Object.keys(clinvarsubStore.submissionThreads).length !== 0
        "
      >
        <v-btn
          class="float-right px-3 py-1 mr-3"
          color="success"
          variant="outlined"
          rounded="xs"
          prepend-icon="mdi-plus-box-outline"
          @click="display = Display.Stepper"
        >
          {{ $t('clinvarSub.new') }}
        </v-btn>
      </template>
    </template>
    <v-card-text v-if="messageText.length > 0">
      <v-alert :type="messageType" closable @click:close="messageText = ''">
        {{ messageText }}
      </v-alert>
    </v-card-text>
    <v-card-subtitle class="text-overline"> {{ $t('clinvarSub.subtitle') }} </v-card-subtitle>

    <v-card-text v-if="!userStore.currentUser">
      <p class="text-center text-grey-darken-2">
        {{ $t('clinvarSub.loginRequired') }}
      </p>
    </v-card-text>

    <v-card-text v-else-if="clinvarsubStore.storeState !== StoreState.Active">
      <v-skeleton-loader type="card" />
    </v-card-text>

    <v-card-text v-else-if="Object.keys(clinvarsubStore.submittingOrgs).length === 0">
      <p>{{ $t('clinvarSub.noOrgs') }}</p>
      <p>
        {{ $t('clinvarSub.noOrgsHint') }}
      </p>
    </v-card-text>

    <v-card-text v-else class="mt-3">
      <template v-if="display === Display.List">
        <template v-if="Object.keys(clinvarsubStore.submissionThreads).length === 0">
          <div class="text-center font-italic text-grey-darken-2">
            {{ $t('clinvarSub.noSubmissions') }}
          </div>
          <div class="text-center">
            <v-btn class="mt-3" color="primary" @click="display = Display.Stepper">
              {{ $t('clinvarSub.createSubmission') }}
            </v-btn>
          </div>
        </template>
        <template v-else>
          <ClinvarsubThreadList
            :seqvar="seqvar"
            :strucvar="strucvar"
            :primary-variant-desc="primaryVariantDesc"
          ></ClinvarsubThreadList>
        </template>
      </template>

      <template v-else-if="display === Display.Stepper">
        <v-stepper v-model="currentStep" alt-labels :items="stepItems" :flat="true" :elevation="0">
          <template #[`prev`]>
            <template
              v-if="v$prepareModel.$errors.length > 0 || v$createUpdateModel.$errors.length > 0"
            >
              <v-btn color="error" @click="() => onClickNext()">
                {{ $t('clinvarSub.fixErrors') }}
              </v-btn>
            </template>
            <template v-else>
              <v-btn color="primary" @click="() => onClickPrevious()">
                {{ $t('clinvarSub.previous') }}
              </v-btn>
            </template>
          </template>
          <template #[`next`]>
            <template v-if="currentStep === Object.values(Steps).indexOf(Steps.Review) + 1">
              <v-btn color="primary" disabled> {{ $t('clinvarSub.next') }} </v-btn>
            </template>
            <template
              v-else-if="
                v$prepareModel.$errors.length > 0 || v$createUpdateModel.$errors.length > 0
              "
            >
              <v-btn color="error" @click="() => onClickNext()">
                {{ $t('clinvarSub.fixErrors') }}
              </v-btn>
            </template>
            <template v-else>
              <v-btn color="primary" @click="() => onClickNext()">
                {{ $t('clinvarSub.next') }}
              </v-btn>
            </template>
          </template>

          <template #[`item.1`]>
            <v-sheet>
              <p class="pb-6 text-body-1">
                {{ $t('clinvarSub.prepareIntro') }}
              </p>
              <form>
                <v-select
                  v-model="prepareModelState.submittingorgId"
                  :label="$t('clinvarSub.submittingOrganisation')"
                  item-title="label"
                  item-value="id"
                  :items="Object.values(clinvarsubStore.submittingOrgs)"
                  :hide-details="true"
                ></v-select>

                <v-switch
                  v-model="prepareModelState.hasScv"
                  class="pt-6"
                  inset
                  :hide-details="true"
                  :label="$t('clinvarSub.hasScvLabel')"
                >
                </v-switch>

                <v-text-field
                  v-model="prepareModelState.scv"
                  :error-messages="v$prepareModel.scv.$errors.map((e: any) => e.$message)"
                  :label="$t('clinvarSub.scvLabel')"
                  class="pt-6"
                  :disabled="!prepareModelState.hasScv"
                  @input="v$prepareModel.scv.$touch"
                  @blur="v$prepareModel.scv.$touch"
                ></v-text-field>

                <v-switch
                  v-model="prepareModelState.desiredPresence"
                  class="pt-6"
                  inset
                  :disabled="!prepareModelState.hasScv"
                  true-icon="mdi-pencil"
                  false-icon="mdi-delete-forever"
                  :true-value="VariantPresence.Present"
                  :false-value="VariantPresence.Absent"
                  :label="
                    prepareModelState.desiredPresence === VariantPresence.Present
                      ? $t('clinvarSub.updateVariant')
                      : $t('clinvarSub.deleteVariant')
                  "
                  :hide-details="true"
                ></v-switch>
              </form>
            </v-sheet>
          </template>
          <template #[`item.2`]>
            <template v-if="prepareModelState.desiredPresence == VariantPresence.Absent">
              <p class="pb-6 text-body-1">
                {{ $t('clinvarSub.deleteReasonIntro') }}
              </p>
              <v-form>
                <v-textarea
                  v-model="deleteModel.reason"
                  :label="$t('clinvarSub.reasonLabel')"
                  :hide-details="true"
                ></v-textarea>
              </v-form>
            </template>
            <template v-else>
              <p class="pb-6 text-body-1">
                {{ $t('clinvarSub.createIntro') }}
              </p>
              <form>
                <div class="text-overline pb-3">{{ $t('clinvarSub.caseConditions') }}</div>
                <p class="pb-3 text-body-2">
                  {{ $t('clinvarSub.conditionParagraph') }}
                </p>
                <v-autocomplete
                  v-model="createUpdateModelState.caseCondition"
                  v-model:search="omimSearchQuery"
                  :items="termsStore.omimTerms"
                  :loading="omimIsLoading"
                  :label="$t('clinvarSub.conditionLabel')"
                  item-title="name"
                  :item-value="(item) => item"
                  clearable
                  :hint="$t('clinvarSub.conditionHint')"
                  persistent-hint
                  class="pb-6"
                  @update:search="debouncedOmimFetchTerms"
                />

                <!-- HPO Terms -->
                <v-autocomplete
                  v-model="createUpdateModelState.caseClinicalFeatures"
                  v-model:search="hpoSearchQuery"
                  :items="termsStore.hpoTerms"
                  :loading="hpoIsLoading"
                  :label="$t('clinvarSub.hpoTermsLabel')"
                  item-title="name"
                  :item-value="(item) => item"
                  multiple
                  chips
                  closable-chips
                  deletable-chips
                  :hint="$t('clinvarSub.hpoHint')"
                  @update:search="debouncedHpoFetchTerms"
                />

                <div class="text-overline pb-3">{{ $t('clinvarSub.clinicalSignificance') }}</div>
                <v-row>
                  <v-col cols="9">
                    <v-select
                      v-model="createUpdateModelState.clinicalSignificanceDescription"
                      :label="$t('clinvarSub.clinicalSignificanceRequired')"
                      :items="Object.values(ClinicalSignificanceDescription)"
                      :hide-details="true"
                    ></v-select>
                  </v-col>
                  <v-col cols="3">
                    <v-text-field
                      v-model="createUpdateModelState.dateLastEvaluated"
                      :error-messages="
                        v$createUpdateModel.dateLastEvaluated.$errors.map((e: any) => e.$message)
                      "
                      :label="$t('clinvarSub.lastEvaluated')"
                      @input="v$createUpdateModel.dateLastEvaluated.$touch"
                      @blur="v$createUpdateModel.dateLastEvaluated.$touch"
                    ></v-text-field>
                  </v-col>
                </v-row>
                <v-textarea
                  v-model="createUpdateModelState.comment"
                  :label="$t('clinvarSub.optionalComment')"
                  :hide-details="true"
                  class="pb-6"
                ></v-textarea>
                <div class="text-overline pb-3">{{ $t('clinvarSub.alleleInformation') }}</div>
                <v-row>
                  <v-col cols="4">
                    <v-select
                      v-model="createUpdateModelState.caseAlleleOrigin"
                      :label="$t('clinvarSub.alleleOrigin')"
                      :items="Object.values(AlleleOrigin)"
                      :hide-details="true"
                      class="pb-6"
                    ></v-select>
                  </v-col>
                  <v-col cols="4">
                    <v-select
                      v-model="createUpdateModelState.modeOfInheritance"
                      :label="$t('clinvarSub.modeOfInheritance')"
                      :items="Object.values(ModeOfInheritance)"
                      :hide-details="true"
                      class="pb-6"
                    ></v-select>
                  </v-col>
                  <v-col cols="4">
                    <v-select
                      v-model="createUpdateModelState.caseCollectionMethod"
                      :label="$t('clinvarSub.collectionMethod')"
                      :items="Object.values(CollectionMethod)"
                      :hide-details="true"
                    ></v-select>
                  </v-col>
                </v-row>
                <v-row v-if="strucvar">
                  <v-col cols="3">
                    <v-text-field
                      v-model="createUpdateModelState.referenceCopyNumber"
                      :error-messages="
                        v$createUpdateModel.referenceCopyNumber.$errors.map((e: any) => e.$message)
                      "
                      :label="$t('clinvarSub.referenceCopyNumber')"
                      @input="v$createUpdateModel.referenceCopyNumber.$touch"
                      @blur="v$createUpdateModel.referenceCopyNumber.$touch"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="3">
                    <v-text-field
                      v-model="createUpdateModelState.copyNumber"
                      :error-messages="
                        v$createUpdateModel.copyNumber.$errors.map((e: any) => e.$message)
                      "
                      :label="$t('clinvarSub.observedCopyNumber')"
                      @input="v$createUpdateModel.copyNumber.$touch"
                      @blur="v$createUpdateModel.copyNumber.$touch"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6">
                    <v-select
                      v-model="createUpdateModelState.structVarMethod"
                      :label="$t('clinvarSub.structVarMethod')"
                      :items="Object.values(StructVarMethodType)"
                      hide-details
                      clearable
                    ></v-select>
                  </v-col>
                </v-row>
              </form>
            </template>
          </template>
          <template #[`item.3`]>
            <v-sheet
              v-if="
                prepareModelState.hasScv &&
                prepareModelState.desiredPresence == VariantPresence.Absent
              "
            >
              <p class="pb-3 text-body-1">
                {{ $t('clinvarSub.deleteConfirmIntro') }}
              </p>

              <div class="pt-3 text-caption">{{ $t('clinvarSub.submittingOrganisation') }}</div>
              <div class="text-body-1">
                {{ currSubmittingOrg?.label }}
              </div>
              <div class="pt-3 text-caption">{{ $t('clinvarSub.scv') }}</div>
              <div class="text-body-1">
                {{ prepareModelState.scv }}
              </div>
              <div class="pt-3 text-caption">{{ $t('clinvarSub.reason') }}</div>
              <div
                class="text-body-1"
                :class="{ 'text-grey-darken-1': !deleteModel.reason?.length }"
              >
                {{ deleteModel.reason || $t('clinvarSub.na') }}
              </div>

              <div class="text-center pt-9">
                <v-btn
                  color="error"
                  prepend-icon="mdi-cloud-remove-outline"
                  :loading="isSubmitting"
                  @click="onSubmitRequest()"
                >
                  {{ $t('clinvarSub.submitDeletion') }}
                </v-btn>
              </div>
            </v-sheet>
            <v-sheet v-else>
              <p class="pb-3 text-body-1">
                {{ $t('clinvarSub.createUpdateIntro') }}
                <template v-if="prepareModelState.hasScv"> {{ $t('clinvarSub.update') }} </template>
                <template v-else> {{ $t('clinvarSub.creation') }} </template>
                {{ $t('clinvarSub.createOrUpdate') }}
                <template v-if="prepareModelState.hasScv">
                  {{ $t('clinvarSub.originalSubmitterNote') }}
                </template>
              </p>

              <v-row>
                <v-col cols="4">
                  <div class="text-overline">{{ $t('clinvarSub.metaInformation') }}</div>
                  <div class="text-caption">{{ $t('clinvarSub.submittingOrganisation') }}</div>
                  <div class="text-body-1">
                    {{ currSubmittingOrg?.label }}
                  </div>
                  <div class="pt-3 text-caption">{{ $t('clinvarSub.operation') }}</div>
                  <div class="text-body-1">
                    <template v-if="prepareModelState.hasScv"> update </template>
                    <span v-else> create </span>
                  </div>
                  <div class="pt-3 text-caption">{{ $t('clinvarSub.scvIdentifier') }}</div>
                  <div class="text-body-1">
                    <template v-if="prepareModelState.hasScv">
                      {{ prepareModelState.scv }}
                    </template>
                    <span v-else class="text-grey-darken-2">
                      {{ $t('clinvarSub.assignedAfterCreation') }}
                    </span>
                  </div>

                  <div class="text-overline pt-6">{{ $t('clinvarSub.caseConditions') }}</div>
                  <div class="text-caption">{{ $t('clinvarSub.conditionLabel') }}</div>
                  <div class="text-body-1">
                    {{ createUpdateModelState.caseCondition?.name || $t('clinvarSub.notProvided') }}
                  </div>
                  <div class="pt-3 text-caption">{{ $t('clinvarSub.hpoTermsLabel') }}</div>
                  <div class="text-body-1">
                    <template v-if="createUpdateModelState.caseClinicalFeatures.length > 0">
                      {{
                        createUpdateModelState.caseClinicalFeatures.map((f) => f.name).join(', ')
                      }}
                    </template>
                    <span v-else class="text-grey-darken-2"> not provided </span>
                  </div>
                </v-col>
                <v-col cols="4">
                  <div class="text-overline">{{ $t('clinvarSub.clinicalSignificanceTitle') }}</div>
                  <div class="text-caption">{{ $t('clinvarSub.lastEvaluated') }}</div>
                  <div class="text-body-1">
                    {{ createUpdateModelState.dateLastEvaluated }}
                  </div>
                  <div class="pt-3 text-caption">{{ $t('clinvarSub.clinicalSignificance') }}</div>
                  <div class="text-body-1">
                    {{ createUpdateModelState.clinicalSignificanceDescription }}
                  </div>
                  <div class="pt-3 text-caption">{{ $t('clinvarSub.comment') }}</div>
                  <div class="text-body-1">
                    <template v-if="createUpdateModelState.comment?.length">
                      {{ createUpdateModelState.comment }}
                    </template>
                    <span v-else class="text-grey-darken-2"> not provided </span>
                  </div>

                  <div class="text-overline">{{ $t('clinvarSub.alleleInformation') }}</div>
                  <div class="text-caption">{{ $t('clinvarSub.alleleOrigin') }}</div>
                  <div class="text-body-1">
                    {{ createUpdateModelState.caseAlleleOrigin }}
                  </div>
                  <div class="pt-3 text-caption">{{ $t('clinvarSub.modeOfInheritance') }}</div>
                  <div class="text-body-1">
                    {{ createUpdateModelState.modeOfInheritance }}
                  </div>
                  <div class="pt-3 text-caption">{{ $t('clinvarSub.collectionMethod') }}</div>
                  <div class="text-body-1">
                    {{ createUpdateModelState.caseCollectionMethod }}
                  </div>
                </v-col>
                <v-col v-if="strucvar" cols="4">
                  <div class="text-overline">
                    {{ $t('clinvarSub.structuralVariantInformation') }}
                  </div>
                  <div class="text-caption">{{ $t('clinvarSub.referenceCopyNumber') }}</div>
                  <div
                    class="text-body-1"
                    :class="{
                      'text-grey-darken-1': !createUpdateModelState.referenceCopyNumber?.length
                    }"
                  >
                    <template v-if="createUpdateModelState.referenceCopyNumber?.length">
                      {{ createUpdateModelState.referenceCopyNumber }}
                    </template>
                    <template v-else>{{ $t('clinvarSub.na') }}</template>
                  </div>
                  <div class="pt-3 text-caption">{{ $t('clinvarSub.observedCopyNumber') }}</div>
                  <div
                    class="text-body-1"
                    :class="{ 'text-grey-darken-1': !createUpdateModelState.copyNumber?.length }"
                  >
                    <template v-if="createUpdateModelState.copyNumber?.length">
                      {{ createUpdateModelState.copyNumber }}
                    </template>
                    <template v-else>{{ $t('clinvarSub.na') }}</template>
                  </div>
                  <div class="pt-3 text-caption">
                    {{ $t('clinvarSub.structVarDetectionMethod') }}
                  </div>
                  <div
                    class="text-body-1"
                    :class="{
                      'text-grey-darken-1': createUpdateModelState.structVarMethod === null
                    }"
                  >
                    {{ createUpdateModelState.structVarMethod ?? $t('clinvarSub.na') }}
                  </div>
                </v-col>
              </v-row>
              <div class="text-center pt-9">
                <v-btn
                  color="primary"
                  :prepend-icon="
                    prepareModelState.hasScv
                      ? 'mdi-cloud-refresh-variant-outline'
                      : 'mdi-cloud-upload-outline'
                  "
                  :loading="isSubmitting"
                  @click="onSubmitRequest()"
                >
                  {{ $t('clinvarSub.submit') }}
                  <template v-if="prepareModelState.hasScv">
                    {{ $t('clinvarSub.update') }}
                  </template>
                  <template v-else> {{ $t('clinvarSub.creation') }} </template>
                  {{ $t('clinvarSub.request') }}
                </v-btn>
              </div>
            </v-sheet>
          </template>
        </v-stepper>
      </template>
    </v-card-text>
  </CollapsibleCard>
</template>
