<script setup lang="ts">
type AcknowledgementsType = {
  [key: string]: {
    name: string
    url: string
    description: string
    doi?: string
  }
}

const Acknowledgements: AcknowledgementsType = {
  ClinVar: {
    name: 'ClinVar',
    url: 'https://www.ncbi.nlm.nih.gov/clinvar/',
    description:
      'ClinVar is a freely accessible, public archive ' +
      'of reports of the relationships among human variations ' +
      'and phenotypes, with supporting evidence.',
    doi: 'DOI: 10.1093/nar/gkx1153'
  },
  Coral: {
    name: 'Coral emoji',
    url: 'https://openmoji.org/library/emoji-1FAB8/',
    description: 'Coral emoji from OpenMoji',
    doi: ''
  }
}
</script>

<template>
  <v-card>
    <v-card-title>{{ $t('about.title') }}</v-card-title>
    <v-divider />
    <v-card-text>
      <p>
        {{ $t('about.intro') }}
      </p>
      <p>
        {{ $t('about.tools') }}
      </p>
      <v-card-subtitle>{{ $t('about.seqvarSubtitle') }}</v-card-subtitle>
      <p>
        {{ $t('about.seqvarText') }}
      </p>
      <v-card-subtitle>{{ $t('about.cnvSubtitle') }}</v-card-subtitle>
      <p>
        {{ $t('about.cnvText') }}
      </p>
      <p>
        {{ $t('about.cnvOutro') }}
      </p>
      <p>
        {{ $t('about.docsIntro') }}
        <a href="https://reev.readthedocs.io/en/latest/">{{ $t('about.docs') }}</a
        >.
      </p>
    </v-card-text>
    <v-card-title>{{ $t('about.acknowledgements') }}</v-card-title>
    <v-divider />
    <v-card-text>
      <p class="description">
        <v-list lines="two">
          <v-list-item v-for="ack in Object.values(Acknowledgements)" :key="ack.name">
            <v-list-item-title>
              <a :href="ack.url" target="_blank">{{ ack.name }}</a>
            </v-list-item-title>
            <v-list-item-subtitle>{{ ack.description }}</v-list-item-subtitle>
            <!-- If there is a doi, then display it -->
            <v-list-item-subtitle v-if="ack.doi">
              <a :href="'https://doi.org/' + ack.doi" target="_blank">{{ ack.doi }}</a>
            </v-list-item-subtitle>
          </v-list-item>
        </v-list>
      </p>
    </v-card-text>
  </v-card>
</template>
