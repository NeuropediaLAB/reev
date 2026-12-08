/**
 * Constants for the `HomeView`.
 *
 * `title`, `text` and descriptive `hintKey` values are i18n keys (see
 * `home.examples.*` in the locale files). `query` values are literal search
 * strings and `hint` values (gene symbols) are rendered as-is.
 */
import { type Example, type Section } from './types'

const SEQVARS_DEV: Example[] = [
  {
    query: 'NM_007294.4(BRCA1):c.5123C>A',
    hintKey: 'home.examples.hintHgvsTranscriptSnv'
  },
  {
    query: 'NM_000179.3:c.4082del',
    hintKey: 'home.examples.hintHgvsTranscriptDeletion'
  },
  {
    query: 'NC_000017.10:g.41197728G>T',
    hintKey: 'home.examples.hintHgvsGenomicSnv'
  },
  {
    query: 'GRCh37-chr17-41197751-G-T',
    hintKey: 'home.examples.hintGnomadStyleVariant'
  },
  {
    query: 'NC_000017.11:43039470:G:A',
    hintKey: 'home.examples.hintCanonicalSpdi'
  }
]

const SEQVARS_PROD: Example[] = [
  {
    query: 'GRCh37:chr6:24302274:T:C',
    hintKey: 'home.examples.hintSplicingVariantSpdi'
  },
  {
    query: 'NM_001267039.1(LARP7):c.855dup',
    hintKey: 'home.examples.hintFrameshiftVariantHgvs'
  },
  {
    query: 'GRCh37-chrX-77245290-G-C',
    hintKey: 'home.examples.hintXChromosomalSnvGnomad'
  },
  {
    query: 'NM_004780.3(TCEAL1):c.124_138dup',
    hintKey: 'home.examples.hintInFrameInsertionHgvs'
  },
  {
    query: 'chrMT:7497:G:A',
    hintKey: 'home.examples.hintMitochondrialSnvSpdi'
  },
  {
    query: 'GRCh38-chrMT-7465-A-AC',
    hintKey: 'home.examples.hintMitochondrialInsertionGnomad'
  }
]

const STRUCVARS_DEV: Example[] = [
  {
    query: 'DEL:chr17:41176312:41277500',
    hintKey: 'home.examples.hintDeletionChr17'
  },
  {
    query: 'DUP-chrX-73565114-73956354',
    hintKey: 'home.examples.hintDuplicationChrX'
  },
  {
    query: 'arr[GRCh37] 7q11(72,650,120_74,154,209)x1',
    hintKey: 'home.examples.hintIscnNotation'
  },
  {
    query: 'GRCh37 7q11(72,650,120_74,154,209)x1',
    hintKey: 'home.examples.hintShorterIscn'
  }
]

const STRUCVARS_PROD: Example[] = [
  {
    query: 'DEL:chr17:41176312:41277500',
    hintKey: 'home.examples.hintDeletionChr17'
  },
  {
    query: 'DUP-chrX-73565114-73956354',
    hintKey: 'home.examples.hintDuplicationChrX'
  },
  {
    query: 'arr[GRCh37] 7q11(72,650,120_74,154,209)x1',
    hintKey: 'home.examples.hintIscnNotation'
  },
  {
    query: 'GRCh37 7q11(72,650,120_74,154,209)x1',
    hintKey: 'home.examples.hintShorterIscn'
  }
]

/** Examples to display below the search on the homepage. */
export const EXAMPLES: Section[] = [
  {
    title: 'home.examples.genes',
    text: 'home.examples.genesText',
    examples: [
      {
        query: 'BRCA1'
      },
      {
        query: 'HGNC:1100',
        hint: 'BRCA1'
      },
      {
        query: '7273',
        hint: 'TTN'
      }
    ]
  },
  {
    title: 'home.examples.sequenceVariants',
    text: 'home.examples.sequenceVariantsText',
    examples: import.meta.env.MODE === 'development' ? SEQVARS_DEV : SEQVARS_PROD
  },
  {
    title: 'home.examples.structuralVariants',
    text: 'home.examples.structuralVariantsText',
    examples: import.meta.env.MODE === 'development' ? STRUCVARS_DEV : STRUCVARS_PROD
  }
]
