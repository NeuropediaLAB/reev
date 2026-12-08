import { describe, expect, it } from 'vitest'

import { resolveSeqvar } from './query'

describe('resolveSeqvar con obj_id real de casearchive', () => {
  const cases = [
    'grch37-17-7577538-C-T',
    'grch37-11-5248232-T-A',
    'grch38-2-166036455-C-A',
    'grch38-X-154031431-G-A'
  ]
  for (const c of cases) {
    it(c, async () => {
      const gb = (c.startsWith('grch38') ? 'grch38' : 'grch37') as any
      const s = await resolveSeqvar(c, gb)
      expect(s.chrom).toBeDefined()
      console.log('RESOLVED', c, '->', s.chrom, s.pos, s.del, s.ins, s.genomeBuild)
    })
  }
})
describe('mis matches con el default de la vista (genomeBuild default grch37, como SeqvarDetailsView)', () => {
  const cases = [
    ['grch37-17-7577538-C-T', true],
    ['grch38-2-166036455-C-A', true]
  ] as const
  for (const [c] of cases) {
    it(`vista-default ${c}`, async () => {
      // lo que hace SeqvarDetailsView: genomeBuild = guessGenomeBuild(query.genomeBuild ?? 'grch37')
      const s = await resolveSeqvar(c, 'grch37' as any)
      expect(s.chrom).toBeDefined()
      console.log('VIEW-RESOLVED', c, '->', s.genomeBuild, s.chrom)
    })
  }
})
