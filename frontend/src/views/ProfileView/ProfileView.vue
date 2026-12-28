<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { useTheme } from 'vuetify'

import FooterDefault from '@/components/FooterDefault/FooterDefault.vue'
import { useUserStore } from '@/stores/user'

const ProfileCaseCard = defineAsyncComponent(
  () => import('@/components/ProfileCaseCard/ProfileCaseCard.vue')
)
const CaseArchiveCard = defineAsyncComponent(
  () => import('@/components/CaseArchiveCard/CaseArchiveCard.vue')
)
const PageHeader = defineAsyncComponent(() => import('@/components/PageHeader/PageHeader.vue'))
const ProfileInformationCard = defineAsyncComponent(
  () => import('@/components/ProfileInformationCard/ProfileInformationCard.vue')
)
const ProfileClinvarsubSubmittingOrgsCard = defineAsyncComponent(
  () =>
    import(
      '@/components/ProfileClinvarsubSubmittingOrgsCard/ProfileClinvarsubSubmittingOrgsCard.vue'
    )
)
const ProfileClinvarsubSubmissionThreadCard = defineAsyncComponent(
  () =>
    import(
      '@/components/ProfileClinvarsubSubmissionThreadCard/ProfileClinvarsubSubmissionThreadCard.vue'
    )
)
const ProfileTestEmailCard = defineAsyncComponent(
  () => import('@/components/ProfileTestEmailCard/ProfileTestEmailCard.vue')
)

const userStore = useUserStore()

const router = useRouter()
const route = useRoute()

/** The global theme. */
const theme = useTheme()
const { t } = useI18n()

enum ProfileSection {
  GeneralInfo = 'general-info',
  CaseInformation = 'case-information',
  CaseArchive = 'case-archive'
}

const PROFILE_PAGES = computed(() => [
  { id: ProfileSection.GeneralInfo, title: t('profileView.overview') },
  { id: ProfileSection.CaseInformation, title: t('caseInfo.title') },
  { id: ProfileSection.CaseArchive, title: t('profileView.caseArchive') }
])

enum ClinvarsubSection {
  SubmittingOrgs = 'clinvar-submittingorgs',
  SubmissionThread = 'clinvar-submissionthreads'
}

const CLINVARSUB_PAGES = computed(() => [
  { id: ClinvarsubSection.SubmittingOrgs, title: t('profileView.orgsKeys') },
  { id: ClinvarsubSection.SubmissionThread, title: t('profileView.submissionActivity') }
])

enum AdminSection {
  SendTestEmail = 'admin-email-test',
  DbMonitor = 'admin-db-monitor'
}

const ADMIN_PAGES = computed(() => [
  { id: AdminSection.SendTestEmail, title: t('profileView.testEmail') },
  { id: AdminSection.DbMonitor, title: t('nav.dbMonitor') }
])

/** URL of the database monitor service, embedded in the admin section. */
const dbMonitorUrl = import.meta.env.VITE_DB_MONITOR_URL ?? 'https://monitor.neuropedialab.org/'

const currentSection = ref<ProfileSection | ClinvarsubSection | AdminSection>(
  ProfileSection.GeneralInfo
)

const updateCurrentSection = (section: ProfileSection | ClinvarsubSection | AdminSection) => {
  currentSection.value = section
  router.push({ hash: `#${section}` })
}

onMounted(async () => {
  if (route.hash) {
    updateCurrentSection(route.hash.slice(1) as ProfileSection)
  } else {
    updateCurrentSection(ProfileSection.GeneralInfo)
  }
})

watch(
  () => route.hash,
  () => {
    updateCurrentSection(route.hash.slice(1) as ProfileSection)
  }
)

/** Return backgorund color for v-main based on current theme. */
const mainBackgroundColor = computed(() => {
  return theme.global.current.value.dark ? 'bg-grey-darken-3' : 'bg-grey-lighten-3'
})
</script>

<template>
  <v-app>
    <PageHeader />
    <v-main :class="mainBackgroundColor">
      <v-container fluid>
        <div v-if="userStore.currentUser">
          <v-row>
            <v-col cols="2">
              <v-list rounded="lg">
                <v-list-subheader>{{ $t('profileView.subheaderProfile') }}</v-list-subheader>
                <v-list-item
                  v-for="section in PROFILE_PAGES"
                  :id="`${section.id}-nav`"
                  :key="section.id"
                  density="compact"
                  @click="updateCurrentSection(section.id)"
                >
                  <v-list-item-title>{{ section.title }}</v-list-item-title>
                </v-list-item>
                <v-list-subheader> {{ $t('profileView.subheaderClinvar') }} </v-list-subheader>
                <v-list-item
                  v-for="section in CLINVARSUB_PAGES"
                  :id="`${section.id}-nav`"
                  :key="section.id"
                  density="compact"
                  @click="updateCurrentSection(section.id)"
                >
                  <v-list-item-title>{{ section.title }}</v-list-item-title>
                </v-list-item>
                <template v-if="userStore.currentUser?.is_superuser">
                  <v-list-subheader>{{ $t('profileView.subheaderAdmin') }}</v-list-subheader>
                  <v-list-item
                    v-for="section in ADMIN_PAGES"
                    :id="`${section.id}-nav`"
                    :key="section.id"
                    density="compact"
                    @click="updateCurrentSection(section.id)"
                  >
                    <v-list-item-title>{{ section.title }}</v-list-item-title>
                  </v-list-item>
                </template>
              </v-list>
            </v-col>
            <v-col cols="10">
              <div
                v-if="currentSection === ProfileSection.GeneralInfo"
                :id="ProfileSection.GeneralInfo"
              >
                <ProfileInformationCard />
              </div>
              <div
                v-if="currentSection === ProfileSection.CaseInformation"
                :id="ProfileSection.CaseInformation"
              >
                <ProfileCaseCard />
              </div>
              <div
                v-if="currentSection === ProfileSection.CaseArchive"
                :id="ProfileSection.CaseArchive"
              >
                <CaseArchiveCard />
              </div>
              <div
                v-if="currentSection === ClinvarsubSection.SubmittingOrgs"
                :id="ClinvarsubSection.SubmittingOrgs"
              >
                <ProfileClinvarsubSubmittingOrgsCard />
              </div>
              <div
                v-if="currentSection === ClinvarsubSection.SubmissionThread"
                :id="ClinvarsubSection.SubmissionThread"
              >
                <ProfileClinvarsubSubmissionThreadCard />
              </div>
              <div
                v-if="
                  currentSection === AdminSection.SendTestEmail &&
                  userStore.currentUser?.is_superuser
                "
                :id="AdminSection.SendTestEmail"
              >
                <ProfileTestEmailCard />
              </div>
              <div
                v-if="
                  currentSection === AdminSection.DbMonitor && userStore.currentUser?.is_superuser
                "
                :id="AdminSection.DbMonitor"
              >
                <v-card>
                  <v-card-title class="d-flex align-center">
                    {{ $t('nav.dbMonitor') }}
                    <v-btn
                      class="ml-auto"
                      variant="text"
                      icon="mdi-open-in-new"
                      :href="dbMonitorUrl"
                      target="_blank"
                      :title="$t('common.openNewTab')"
                    />
                  </v-card-title>
                  <v-card-text class="pa-2">
                    <iframe
                      :src="dbMonitorUrl"
                      :title="$t('nav.dbMonitor')"
                      style="width: 100%; height: 78vh; border: 0; border-radius: 8px"
                    />
                  </v-card-text>
                </v-card>
              </div>
            </v-col>
          </v-row>
        </div>

        <div v-else>
          <v-row>
            <v-spacer></v-spacer>
            <v-col cols="9">
              <v-card class="mx-auto pa-4 pb-8 mt-12" min-width="400" max-width="448">
                <v-card-item>
                  <v-card-title>{{ $t('profileInfo.userProfile') }}</v-card-title>

                  <v-card-subtitle>{{ $t('profileView.notLoggedIn') }}</v-card-subtitle>
                </v-card-item>

                <v-card-text>
                  <v-row class="pt-6" justify="center">
                    <v-btn id="login" prepend-icon="mdi-key-variant" color="success" to="/login">
                      {{ $t('nav.login') }}
                    </v-btn>
                  </v-row>
                </v-card-text>
              </v-card>
            </v-col>
            <v-spacer></v-spacer>
          </v-row>
        </div>
        <FooterDefault />
      </v-container>
    </v-main>
  </v-app>
</template>
