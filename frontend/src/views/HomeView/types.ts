import { type GenomeBuild } from '@bihealth/reev-frontend-lib/lib/genomeBuilds'

/** Interface for one example. */
export interface Example {
  query: string
  genomeBuild?: GenomeBuild
  /** Literal hint rendered as-is (e.g., a gene symbol). */
  hint?: string
  /** i18n key for a translatable hint. */
  hintKey?: string
}

/** Interface for a section of examples. */
export interface Section {
  title: string
  text?: string
  examples: Example[]
}
