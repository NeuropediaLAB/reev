<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import { useTheme } from 'vuetify'

// Components
const PageHeader = defineAsyncComponent(() => import('@/components/PageHeader/PageHeader.vue'))

/** The global theme. */
const theme = useTheme()

/** Return backgorund color for v-main based on current theme. */
const mainBackgroundColor = computed(() => {
  return theme.global.current.value.dark ? 'bg-grey-darken-3' : 'bg-grey-lighten-3'
})
</script>

<template>
  <PageHeader />
  <v-main :class="mainBackgroundColor">
    <v-container class="docs-view">
      <v-row>
        <v-col>
          <h1>{{ $t('acmgDocs.strucvarTitle') }}</h1>

          <!-- Loss Criteria -->
          <div class="pathogenic">
            <h2>{{ $t('acmgDocs.copyNumberLoss') }}</h2>
            <ul>
              <li>
                <h3>Loss 1A</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Contiene elementos codificantes de proteínas u
                  otros elementos funcionalmente importantes conocidos.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Contenido de la pérdida de número de copia</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Loss1B</p>
              </li>
              <li>
                <h3>Loss 1B</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: NO contiene elementos codificantes de proteínas
                  ni ningún elemento funcionalmente importante conocido.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: [Proporcionar una pista]</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.6</p>
                <p>{{ $t('acmgDocs.maxScore') }}: -0.6</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1A, Loss2A, Loss2B, Loss2C1,
                  Loss2C2, Loss2D1, Loss2D2, Loss2D3, Loss2D4, Loss3B, Loss3C
                </p>
              </li>

              <!-- Criteria 2A -->
              <li>
                <h3>Loss 2A</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición completa de un gen HI establecido
                  o región genómica.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Superposición con genes HI ESTABLECIDOS o regiones
                  genómicas y consideración del motivo de la derivación
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 1</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 1</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2E, Loss2F, Loss2G, Loss2H
                </p>
              </li>

              <!-- Criteria 2B -->
              <li>
                <h3>Loss 2B</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición parcial de una región genómica HI
                  establecida.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Continuar evaluación</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2E, Loss2F, Loss2G, Loss2H
                </p>
              </li>
              <!-- Criteria 2C-1 -->
              <li>
                <h3>Loss 2C-1</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición parcial con el extremo 5' de un
                  gen HI establecido (el extremo 3' del gen no está involucrado) y la secuencia
                  codificante está involucrada.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Rango: 0.45 - 1.0</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 1</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2E, Loss2F, Loss2G, Loss2H
                </p>
              </li>

              <!-- Criteria 2C-2 -->
              <li>
                <h3>Loss 2C-2</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición parcial con el extremo 5' de un
                  gen HI establecido (el extremo 3' del gen no está involucrado) y solo está
                  involucrada la 5' UTR.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Rango: 0.45 - 1.0</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2E, Loss2F, Loss2G, Loss2H
                </p>
              </li>

              <!-- Criteria 2D-1 -->
              <li>
                <h3>Loss 2D-1</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición parcial con el extremo 3' de un
                  gen HI establecido (el extremo 5' del gen no está involucrado) y solo está
                  involucrada la región no traducida 3'.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Continuar evaluación</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2E, Loss2F, Loss2G, Loss2H
                </p>
              </li>

              <!-- Criteria 2D-2 -->
              <li>
                <h3>Loss 2D-2</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición parcial con el extremo 3' de un
                  gen HI establecido (el extremo 5' del gen no está involucrado) y solo está
                  involucrado el último exón. Se han reportado otras variantes patogénicas
                  establecidas en este exón.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Rango: 0.45 - 0.9</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2E, Loss2F, Loss2G, Loss2H
                </p>
              </li>

              <!-- Criteria 2D-3 -->
              <li>
                <h3>Loss 2D-3</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición parcial con el extremo 3' de un
                  gen HI establecido (el extremo 5' del gen no está involucrado) y solo está
                  involucrado el último exón. No se han reportado otras variantes patogénicas
                  establecidas en este exón.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Rango: 0.3 - 0.45</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2E, Loss2F, Loss2G, Loss2H
                </p>
              </li>

              <!-- Criteria 2D-4 -->
              <li>
                <h3>Loss 2D-4</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición parcial con el extremo 3' de un
                  gen HI establecido (el extremo 5' del gen no está involucrado) e incluye otros
                  exones además del último exón. Se espera que ocurra decaimiento mediado por
                  nonsense.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Rango: 0.45 - 1.0</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 1.0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2E, Loss2F, Loss2G, Loss2H
                </p>
              </li>

              <!-- Criteria 2E -->
              <li>
                <h3>Loss 2E</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Ambos puntos de ruptura están dentro del mismo
                  gen (CNV intragénica; variante de secuencia a nivel génico).
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Ver las especificaciones PVS1 del grupo de trabajo
                  ClinGen SVI
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2A, Loss2B, Loss2C1,
                  Loss2C2, Loss2D1, Loss2D2, Loss2D3, Loss2D4, Loss2F, Loss2G, Loss2H
                </p>
              </li>

              <!-- Criteria 2F -->
              <li>
                <h3>Loss 2F</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Completamente contenida dentro de una región de
                  CNV benigna establecida.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Superposición con genes benignos ESTABLECIDOS o
                  regiones genómicas
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -1</p>
                <p>{{ $t('acmgDocs.minScore') }}: -1</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss2A, Loss2B, Loss2C1, Loss2C2,
                  Loss2D1, Loss2D2, Loss2D3, Loss2D4, Loss2E, Loss2G, Loss2H
                </p>
              </li>

              <!-- Criteria 2G -->
              <li>
                <h3>Loss 2G</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Se superpone con una CNV benigna establecida,
                  pero incluye material genómico adicional.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Continuar evaluación</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2A, Loss2B, Loss2C1,
                  Loss2C2, Loss2D1, Loss2D2, Loss2D3, Loss2D4, Loss2E, Loss2F, Loss2H
                </p>
              </li>

              <!-- Criteria 2H -->
              <li>
                <h3>Loss 2H</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Dos o más predictores de HI sugieren que AL
                  MENOS UN gen en el intervalo es HI.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Predictores de insuficiencia haploide</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.15</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.15</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2A, Loss2B, Loss2C1,
                  Loss2C2, Loss2D1, Loss2D2, Loss2D3, Loss2D4, Loss2E, Loss2F, Loss2G
                </p>
              </li>
              <!-- Criteria 3A -->
              <li>
                <h3>Loss 3A</h3>
                <p>{{ $t('acmgDocs.description') }}: 0-24 genes.</p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Número de genes RefSeq codificantes de proteínas total
                  o parcialmente incluidos en la pérdida de número de copia
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Loss3B, Loss3C</p>
              </li>

              <!-- Criteria 3B -->
              <li>
                <h3>Loss 3B</h3>
                <p>{{ $t('acmgDocs.description') }}: 25-34 genes.</p>
                <p>{{ $t('acmgDocs.hint') }}:</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2E, Loss3A, Loss3C</p>
              </li>

              <!-- Criteria 3C -->
              <li>
                <h3>Loss 3C</h3>
                <p>{{ $t('acmgDocs.description') }}: 35+ genes.</p>
                <p>{{ $t('acmgDocs.hint') }}:</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Loss1B, Loss2E, Loss3A, Loss3B</p>
              </li>

              <!-- Criteria 4A -->
              <li>
                <h3>Loss 4A</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El probando reportado tiene una deleción
                  completa o una variante LOF dentro de un gen abarcado por la pérdida de número de
                  copia observada O una pérdida de número de copia superpuesta similar en contenido
                  genómico a la pérdida observada Y el fenotipo reportado es altamente específico y
                  relativamente único del gen o región genómica.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: De novo confirmado: 0.45 puntos cada uno; de novo
                  asumido: 0.30 puntos cada uno (rango: 0.15 a 0.45)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Loss4B, Loss4C</p>
              </li>

              <!-- Criteria 4B -->
              <li>
                <h3>Loss 4B</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El probando reportado tiene una deleción
                  completa o una variante LOF dentro de un gen abarcado por la pérdida de número de
                  copia observada O una pérdida de número de copia superpuesta similar en contenido
                  genómico a la pérdida observada Y el fenotipo reportado es consistente con el
                  gen/región genómica, es altamente específico, pero no necesariamente único del
                  gen/región genómica.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: De novo confirmado: 0.30 puntos cada uno; de novo
                  asumido: 0.15 puntos cada uno (rango: 0 a 0.45)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Loss4A, Loss4C</p>
              </li>

              <!-- Criteria 4C -->
              <li>
                <h3>Loss 4C</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El probando reportado tiene una deleción
                  completa o una variante LOF dentro de un gen abarcado por la pérdida de número de
                  copia observada O una pérdida de número de copia superpuesta similar en contenido
                  genómico a la pérdida observada Y el fenotipo reportado es consistente con el
                  gen/región genómica, pero no altamente específico y/o con alta heterogeneidad
                  genética.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: De novo confirmado: 0.15 puntos cada uno; de novo
                  asumido: 0.10 puntos cada uno (rango: 0 a 0.30)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.15</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Loss4A, Loss4B</p>
              </li>

              <!-- Criteria 4D -->
              <li>
                <h3>Loss 4D</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El probando reportado tiene una deleción
                  completa o una variante LOF dentro de un gen abarcado por la pérdida de número de
                  copia observada O una pérdida de número de copia superpuesta similar en contenido
                  genómico a la pérdida observada Y el fenotipo reportado NO es consistente con lo
                  esperado para el gen/región genómica o no es consistente en general.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Evidencia de caso individual — fenotipo inconsistente
                  (rango: 0 a -0.3)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.3</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4E -->
              <li>
                <h3>Loss 4E</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El probando reportado tiene un fenotipo
                  altamente específico consistente con el gen/región genómica, pero la herencia de
                  la variante es desconocida.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Evidencia de caso individual — herencia desconocida
                  (rango: 0 a 0.15)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.1</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4F -->
              <li>
                <h3>Loss 4F</h3>
                <p>{{ $t('acmgDocs.description') }}: 3-4 segregaciones observadas.</p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Evidencia de caso individual — segregación entre
                  miembros familiares afectados de manera similar
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.15</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.15</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4G -->
              <li>
                <h3>Loss 4G</h3>
                <p>{{ $t('acmgDocs.description') }}: 5-6 segregaciones observadas.</p>
                <p>{{ $t('acmgDocs.hint') }}:</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4H -->
              <li>
                <h3>Loss 4H</h3>
                <p>{{ $t('acmgDocs.description') }}: 7+ segregaciones observadas.</p>
                <p>{{ $t('acmgDocs.hint') }}:</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4I -->
              <li>
                <h3>Loss 4I</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La variante NO se encuentra en otro individuo de
                  la familia del probando AFECTADO con un fenotipo consistente, específico y bien
                  definido (sin fenocopias conocidas).
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Evidencia de caso individual — no segregaciones: -0.45
                  puntos por familia (rango: 0 a -0.45)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4J -->
              <li>
                <h3>Loss 4J</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La variante SÍ se encuentra en otro individuo de
                  la familia del probando NO AFECTADO con el fenotipo específico y bien definido
                  observado en el probando.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: -0.30 puntos por familia (rango: 0 a -0.30)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>
              <!-- Criteria 4K -->
              <li>
                <h3>Loss 4K</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La variante SÍ se encuentra en otro individuo de
                  la familia del probando NO AFECTADO con el fenotipo inespecífico observado en el
                  probando
                </p>
                <p>{{ $t('acmgDocs.hint') }}: -0.15 puntos por familia (rango: 0 a -0.15)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.15</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.3</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4L -->
              <li>
                <h3>Loss 4L</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Aumento estadísticamente significativo entre las
                  observaciones en casos (con fenotipo consistente, específico y bien definido)
                  comparado con controles.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Evidencia caso-control y de población. 0.45 por estudio
                  (rango: 0 a 0.45 por estudio)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4M -->
              <li>
                <h3>Loss 4M</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Aumento estadísticamente significativo entre las
                  observaciones en casos (sin fenotipo consistente, inespecífico O fenotipo
                  desconocido) comparado con controles.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: 0.30 por estudio (rango: 0 a 0.30 por estudio)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4N -->
              <li>
                <h3>Loss 4N</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Ninguna diferencia estadísticamente
                  significativa entre las observaciones en casos y controles.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: -0.90 (por estudio) (rango: 0 a -0.90 por estudio)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4O -->
              <li>
                <h3>Loss 4O</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición con variación poblacional común.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: (rango: 0 a -1)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>
              <!-- Criteria 5A -->
              <li>
                <h3>Loss 5A</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Usar la categoría apropiada de la sección de
                  puntuación de novo en la sección 4.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: La pérdida de número de copia observada es de novo.
                  Usar las categorías de puntuación de novo de la sección 4 (4A-4D) para determinar
                  la puntuación
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss 5B, Loss 5C, Loss 5D, Loss 5E, Loss
                  5F, Loss 5G, Loss 5H
                </p>
              </li>

              <!-- Criteria 5B -->
              <li>
                <h3>Loss 5B</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Paciente con fenotipo específico y bien definido
                  y sin historia familiar. La CNV se hereda de un progenitor aparentemente no
                  afectado.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: La pérdida de número de copia observada es heredada.
                  (rango: 0 a -0.45)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.45</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss 5A, Loss 5C, Loss 5D, Loss 5E, Loss
                  5F, Loss 5G, Loss 5H
                </p>
              </li>

              <!-- Criteria 5C -->
              <li>
                <h3>Loss 5C</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Paciente con fenotipo inespecífico y sin
                  historia familiar. La CNV se hereda de un progenitor aparentemente no afectado.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: (rango: 0 a -0.30)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.15</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.3</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss 5A, Loss 5B, Loss 5D, Loss 5E, Loss
                  5F, Loss 5G, Loss 5H
                </p>
              </li>

              <!-- Criteria 5D -->
              <li>
                <h3>Loss 5D</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La CNV segrega con un fenotipo consistente
                  observado en la familia del paciente.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Usar las categorías de puntuación de segregación de la
                  sección 4 (4F-4H) para determinar la puntuación
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss 5A, Loss 5B, Loss 5C, Loss 5E, Loss
                  5F, Loss 5G, Loss 5H
                </p>
              </li>

              <!-- Criteria 5E -->
              <li>
                <h3>Loss 5E</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Usar la categoría apropiada de la sección de no
                  segregación en la sección 4.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Pérdida de número de copia observada — no
                  segregaciones. Usar las categorías de puntuación de no segregación de la sección 4
                  (4I-4K) para determinar la puntuación
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.45</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss 5A, Loss 5B, Loss 5C, Loss 5D, Loss
                  5F, Loss 5G, Loss 5H
                </p>
              </li>

              <!-- Criteria 5F -->
              <li>
                <h3>Loss 5F</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La información de herencia no está disponible o
                  no es informativa.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Otro</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss 5A, Loss 5B, Loss 5C, Loss 5D, Loss
                  5E, Loss 5G, Loss 5H
                </p>
              </li>
              <!-- Criteria 5G -->
              <li>
                <h3>Loss 5G</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La información de herencia no está disponible o
                  no es informativa. El fenotipo del paciente es inespecífico, pero consistente con
                  lo descrito en casos similares.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: (rango: 0 a 0.15)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.1</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.15</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss 5A, Loss 5B, Loss 5C, Loss 5D, Loss
                  5E, Loss 5F, Loss 5H
                </p>
              </li>

              <!-- Criteria 5H -->
              <li>
                <h3>Loss 5H</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La información de herencia no está disponible o
                  no es informativa. El fenotipo del paciente es altamente específico y consistente
                  con lo descrito en casos similares.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: (rango: 0 a 0.30)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.3</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Loss 5A, Loss 5B, Loss 5C, Loss 5D, Loss
                  5E, Loss 5F, Loss 5G
                </p>
              </li>
            </ul>
          </div>

          <!-- Gain Criteria -->
          <div class="benign">
            <h2>{{ $t('acmgDocs.copyNumberGain') }}</h2>
            <ul>
              <!-- Criteria 1A -->
              <li>
                <h3>Gain 1A</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Contiene elementos codificantes de proteínas u
                  otros elementos funcionalmente importantes conocidos.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Contenido de la ganancia de número de copia (continuar
                  evaluación)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B</p>
              </li>

              <!-- Criteria 1B -->
              <li>
                <h3>Gain 1B</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: NO contiene elementos codificantes de proteínas
                  ni ningún elemento funcionalmente importante conocido.
                </p>
                <p>{{ $t('acmgDocs.hint') }}:</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.6</p>
                <p>{{ $t('acmgDocs.maxScore') }}: -0.6</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Gain 1A, Gain 2A, Gain 2B, Gain 2E, Gain
                  2G, Gain 2H, Gain 2I, Gain 2J, Gain 2K, Gain 2L, Gain 3B, Gain 3C
                </p>
              </li>

              <!-- Criteria 2A -->
              <li>
                <h3>Gain 2A</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición completa; el gen TS o la región
                  crítica mínima está completamente contenida dentro de la ganancia de número de
                  copia observada.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Superposición con genes TS ESTABLECIDOS o regiones
                  genómicas
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 1</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 1</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B, Gain 2C, Gain 2D, Gain 2E, Gain
                  2F, Gain 2I
                </p>
              </li>
              <!-- Criteria 2B -->
              <li>
                <h3>Gain 2B</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición parcial de una región TS
                  establecida • La CNV observada NO contiene el gen causante conocido o la región
                  crítica para esta región genómica TS establecida O • No está claro si el gen
                  causante conocido o la región crítica está afectado O • No se ha establecido un
                  gen causante o región crítica específico para esta región genómica TS.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Continuar evaluación</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B, Gain 2C, Gain 2D</p>
              </li>

              <!-- Criteria 2C -->
              <li>
                <h3>Gain 2C</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Idéntica en contenido génico a la ganancia de
                  número de copia benigna establecida.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Superposición con genes de ganancia de número de copia
                  benigna ESTABLECIDA o regiones genómicas
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -1</p>
                <p>{{ $t('acmgDocs.minScore') }}: -1</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 2A, Gain 2B</p>
              </li>

              <!-- Criteria 2D -->
              <li>
                <h3>Gain 2D</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Menor que la ganancia de número de copia benigna
                  establecida, el/los punto(s) de ruptura no interrumpen genes codificantes de
                  proteínas.
                </p>
                <p>{{ $t('acmgDocs.hint') }}:</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -1</p>
                <p>{{ $t('acmgDocs.minScore') }}: -1</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 2A, Gain 2B</p>
              </li>

              <!-- Criteria 2E -->
              <li>
                <h3>Gain 2E</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Menor que la ganancia de número de copia benigna
                  establecida, el/los punto(s) de ruptura potencialmente interrumpen un gen
                  codificante de proteínas.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Continuar evaluación</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B, Gain 2A</p>
              </li>

              <!-- Criteria 2F -->
              <li>
                <h3>Gain 2F</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Mayor que la ganancia de número de copia benigna
                  conocida, no incluye genes codificantes de proteínas adicionales.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: (rango: 0 a -1)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.minScore') }}: -1</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 2A</p>
              </li>
              <!-- Criteria 2G -->
              <li>
                <h3>Gain 2G</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Se superpone con una ganancia de número de copia
                  benigna pero incluye material genómico adicional.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Continuar evaluación</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B</p>
              </li>

              <!-- Criteria 2H -->
              <li>
                <h3>Gain 2H</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Gen HI completamente contenido dentro de la
                  ganancia de número de copia observada.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Superposición con gen(s) HI ESTABLECIDO(s). Continuar
                  evaluación
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B, Gain 2I</p>
              </li>

              <!-- Criteria 2I -->
              <li>
                <h3>Gain 2I</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Ambos puntos de ruptura están dentro del mismo
                  gen (variante de secuencia a nivel génico, posiblemente resultante en pérdida de
                  función [LOF]).
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Punto(s) de ruptura dentro de genes HI ESTABLECIDOS.
                  Ver las especificaciones PVS1 del grupo de trabajo ClinGen SVI • PVS1 = 0.90
                  (Rango: 0.45 a 0.90) • PVS1_Fuerte = 0.45 (Rango: 0.30 a 0.90) • N/A = 0
                  (Continuar evaluación)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B, Gain 2H, Gain 2J, Gain 2K</p>
              </li>

              <!-- Criteria 2J -->
              <li>
                <h3>Gain 2J</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Un punto de ruptura está dentro de un gen HI
                  establecido, el fenotipo del paciente es inconsistente con lo esperado para la LOF
                  de ese gen O desconocido.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Continuar evaluación</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B, Gain 2I</p>
              </li>
              <!-- Criteria 2K -->
              <li>
                <h3>Gain 2K</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Un punto de ruptura está dentro de un gen HI
                  establecido, el fenotipo del paciente es altamente específico y consistente con lo
                  esperado para la LOF de ese gen.
                </p>
                <p>{{ $t('acmgDocs.hint') }}:</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B, Gain 2I</p>
              </li>

              <!-- Criteria 2L -->
              <li>
                <h3>Gain 2L</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Uno o ambos puntos de ruptura están dentro de
                  gen(s) sin significancia clínica establecida.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Puntos de ruptura dentro de otro(s) gen(s). Continuar
                  evaluación
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B</p>
              </li>

              <!-- Criteria 3A -->
              <li>
                <h3>Gain 3A</h3>
                <p>{{ $t('acmgDocs.description') }}: 0-34 genes.</p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Número de genes RefSeq codificantes de proteínas total
                  o parcialmente incluidos en la ganancia de número de copia
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 3B, Gain 3C</p>
              </li>

              <!-- Criteria 3B -->
              <li>
                <h3>Gain 3B</h3>
                <p>{{ $t('acmgDocs.description') }}: 35-49 genes.</p>
                <p>{{ $t('acmgDocs.hint') }}:</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B, Gain 2I, Gain 3A, Gain 3C</p>
              </li>

              <!-- Criteria 3C -->
              <li>
                <h3>Gain 3C</h3>
                <p>{{ $t('acmgDocs.description') }}: 50+ genes.</p>
                <p>{{ $t('acmgDocs.hint') }}:</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 1B, Gain 2I, Gain 3A, Gain 3B</p>
              </li>
              <!-- Criteria 4A -->
              <li>
                <h3>Gain 4A</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El probando reportado tiene una duplicación
                  completa de uno o más genes dentro de la ganancia de número de copia observada O
                  una ganancia de número de copia superpuesta similar en contenido genómico a la
                  ganancia observada Y el fenotipo reportado es altamente específico y relativamente
                  único del gen o región genómica.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: De novo confirmado: 0.45 puntos cada uno, de novo
                  asumido: 0.30 puntos cada uno (rango: 0.15 a 0.45)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4B, Gain 4C, Gain 4D</p>
              </li>

              <!-- Criteria 4B -->
              <li>
                <h3>Gain 4B</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El probando reportado tiene una duplicación
                  completa de uno o más genes dentro de la ganancia de número de copia observada O
                  una ganancia de número de copia superpuesta similar en contenido genómico a la
                  ganancia observada Y el fenotipo reportado es consistente con el gen/región
                  genómica, es altamente específico, pero no necesariamente único del gen/región
                  genómica.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: De novo confirmado: 0.30 puntos cada uno, de novo
                  asumido: 0.15 puntos cada uno (rango: 0 a 0.45)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.15</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4A, Gain 4C, Gain 4D</p>
              </li>

              <!-- Criteria 4C -->
              <li>
                <h3>Gain 4C</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El probando reportado tiene una duplicación
                  completa de uno o más genes dentro de la ganancia de número de copia observada O
                  una ganancia de número de copia superpuesta similar en contenido genómico a la
                  ganancia observada Y el fenotipo reportado es consistente con el gen/región
                  genómica, pero no altamente específico y/o con alta heterogeneidad genética.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: De novo confirmado: 0.15 puntos cada uno, de novo
                  asumido: 0.10 puntos cada uno (rango: 0 a 0.30)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.15</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.9</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4A, Gain 4B, Gain 4D</p>
              </li>

              <!-- Criteria 4D -->
              <li>
                <h3>Gain 4D</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El probando reportado tiene una duplicación
                  completa de uno o más genes dentro de la ganancia de número de copia observada O
                  una ganancia de número de copia superpuesta similar en contenido genómico a la
                  ganancia observada Y el fenotipo reportado NO es consistente con el gen/región
                  genómica o no es consistente en general.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Evidencia de caso individual — fenotipo inconsistente.
                  0 puntos cada uno (rango: 0 a -0.30)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.3</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4A, Gain 4B, Gain 4C</p>
              </li>
              <!-- Criteria 4E -->
              <li>
                <h3>Gain 4E</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El probando reportado tiene un fenotipo
                  altamente específico consistente con el gen/región genómica, pero la herencia de
                  la variante es desconocida.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Evidencia de caso individual — herencia desconocida.
                  0.10 puntos cada uno (rango: 0 a 0.15)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.1</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4F -->
              <li>
                <h3>Gain 4F</h3>
                <p>{{ $t('acmgDocs.description') }}: 3-4 segregaciones observadas.</p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Evidencia de caso individual — segregación entre
                  miembros familiares afectados de manera similar
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.15</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4G, Gain 4H</p>
              </li>

              <!-- Criteria 4G -->
              <li>
                <h3>Gain 4G</h3>
                <p>{{ $t('acmgDocs.description') }}: 5-6 segregaciones observadas.</p>
                <p>{{ $t('acmgDocs.hint') }}: Ninguno</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4F, Gain 4H</p>
              </li>

              <!-- Criteria 4H -->
              <li>
                <h3>Gain 4H</h3>
                <p>{{ $t('acmgDocs.description') }}: 7+ segregaciones observadas.</p>
                <p>{{ $t('acmgDocs.hint') }}: Ninguno</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4F, Gain 4G</p>
              </li>

              <!-- Criteria 4I -->
              <li>
                <h3>Gain 4I</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La variante NO se encuentra en otro individuo de
                  la familia del probando AFECTADO con un fenotipo consistente, específico y bien
                  definido (sin fenocopias conocidas).
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Evidencia de caso individual — no segregaciones. -0.45
                  puntos por familia (rango: 0 a -0.45)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4K</p>
              </li>

              <!-- Criteria 4J -->
              <li>
                <h3>Gain 4J</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La variante SÍ se encuentra en otro individuo de
                  la familia del probando NO AFECTADO con el fenotipo específico y bien definido
                  observado en el probando.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: -0.30 puntos por familia (rango: 0 a -0.30)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.3</p>
                <p>{{ $t('acmgDocs.maxScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4K</p>
              </li>
              <!-- Criteria 4K -->
              <li>
                <h3>Gain 4K</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La variante SÍ se encuentra en otro individuo de
                  la familia del probando NO AFECTADO con el fenotipo inespecífico observado en el
                  probando.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: -0.15 puntos por familia (rango: 0 a -0.15)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.15</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.3</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4I, Gain 4J</p>
              </li>

              <!-- Criteria 4L -->
              <li>
                <h3>Gain 4L</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Aumento estadísticamente significativo entre las
                  observaciones en casos (con fenotipo consistente, específico y bien definido)
                  comparado con controles.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Evidencia caso-control y de población. 0.45 por estudio
                  (rango: 0 a 0.45 por estudio)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4M</p>
              </li>

              <!-- Criteria 4M -->
              <li>
                <h3>Gain 4M</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Aumento estadísticamente significativo entre las
                  observaciones en casos (con fenotipo consistente, inespecífico o fenotipo
                  desconocido) comparado con controles.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: 0.30 por estudio (rango: 0 a 0.30 por estudio)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Gain 4L</p>
              </li>

              <!-- Criteria 4N -->
              <li>
                <h3>Gain 4N</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Ninguna diferencia estadísticamente
                  significativa entre las observaciones en casos y controles.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: -0.90 (por estudio) (rango: 0 a -0.90 por estudio)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>

              <!-- Criteria 4O -->
              <li>
                <h3>Gain 4O</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Superposición con variación poblacional común.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: (rango: 0 a -1)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.9</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>{{ $t('acmgDocs.conflictingEvidence') }}: Ninguno</p>
              </li>
              <!-- Criteria 5A -->
              <li>
                <h3>Gain 5A</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Usar la categoría apropiada de la sección de
                  puntuación de novo en la sección 4.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: La ganancia de número de copia observada es de novo.
                  Usar las categorías de puntuación de novo de la sección 4 (4A-4D) para determinar
                  la puntuación
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Gain 5B, Gain 5C, Gain 5D, Gain 5E, Gain
                  5F, Gain 5G, Gain 5H
                </p>
              </li>

              <!-- Criteria 5B -->
              <li>
                <h3>Gain 5B</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Paciente con un fenotipo específico y bien
                  definido y sin historia familiar. La ganancia de número de copia se hereda de un
                  progenitor aparentemente no afectado.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: La ganancia de número de copia observada es heredada.
                  (rango: 0 a -0.45)
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.45</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Gain 5A, Gain 5C, Gain 5D, Gain 5E, Gain
                  5F, Gain 5G, Gain 5H
                </p>
              </li>

              <!-- Criteria 5C -->
              <li>
                <h3>Gain 5C</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Paciente con fenotipo inespecífico y sin
                  historia familiar. La ganancia de número de copia se hereda de un progenitor
                  aparentemente no afectado.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: (rango: 0 a -0.30)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.15</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.3</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Gain 5A, Gain 5B, Gain 5D, Gain 5E, Gain
                  5F, Gain 5G, Gain 5H
                </p>
              </li>

              <!-- Criteria 5D -->
              <li>
                <h3>Gain 5D</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La CNV segrega con fenotipo consistente
                  observado en la familia del paciente.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Usar las categorías de puntuación de segregación de la
                  sección 4 (4F-4H) para determinar la puntuación
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.45</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Gain 5A, Gain 5B, Gain 5C, Gain 5E, Gain
                  5F, Gain 5G, Gain 5H
                </p>
              </li>
              <!-- Criteria 5E -->
              <li>
                <h3>Gain 5E</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Usar la categoría apropiada de la sección de no
                  segregación en la sección 4.
                </p>
                <p>
                  {{ $t('acmgDocs.hint') }}: Ganancia de número de copia observada — no
                  segregaciones. Usar las categorías de puntuación de no segregación de la sección 4
                  (4I-4K) para determinar la puntuación
                </p>
                <p>{{ $t('acmgDocs.defaultScore') }}: -0.45</p>
                <p>{{ $t('acmgDocs.minScore') }}: -0.45</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Gain 5A, Gain 5B, Gain 5C, Gain 5D, Gain
                  5F, Gain 5G, Gain 5H
                </p>
              </li>

              <!-- Criteria 5F -->
              <li>
                <h3>Gain 5F</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La información de herencia no está disponible o
                  no es informativa.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Ninguno</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Gain 5A, Gain 5B, Gain 5C, Gain 5D, Gain
                  5E, Gain 5G, Gain 5H
                </p>
              </li>

              <!-- Criteria 5G -->
              <li>
                <h3>Gain 5G</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La información de herencia no está disponible o
                  no es informativa. El fenotipo del paciente es inespecífico, pero consistente con
                  lo descrito en casos similares.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: (rango: 0 a 0.15)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.1</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.15</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Gain 5A, Gain 5B, Gain 5C, Gain 5D, Gain
                  5E, Gain 5F, Gain 5H
                </p>
              </li>

              <!-- Criteria 5H -->
              <li>
                <h3>Gain 5H</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La información de herencia no está disponible o
                  no es informativa. El fenotipo del paciente es altamente específico y consistente
                  con lo descrito en casos similares.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: (rango: 0 a 0.30)</p>
                <p>{{ $t('acmgDocs.defaultScore') }}: 0.3</p>
                <p>{{ $t('acmgDocs.minScore') }}: 0</p>
                <p>{{ $t('acmgDocs.maxScore') }}: 0.3</p>
                <p>
                  {{ $t('acmgDocs.conflictingEvidence') }}: Gain 5A, Gain 5B, Gain 5C, Gain 5D, Gain
                  5E, Gain 5F, Gain 5G
                </p>
              </li>
            </ul>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<style scoped>
.docs-view {
  padding: 40px;
}

h2 {
  color: #333;
}

ul {
  list-style-type: none;
  padding: 0;
}

li {
  margin-bottom: 20px;
  border: 1px solid #ddd;
  padding: 10px;
  border-radius: 5px;
}

/* Pathogenic Criteria Styles */
.pathogenic h3 {
  background-color: #ff8080;
  color: #fff;
  padding: 5px 10px;
  border-radius: 5px;
  margin: 0;
}

.pathogenic p {
  font-weight: bold;
}

/* Benign Criteria Styles */
.benign h3 {
  background-color: #2196f3;
  color: #fff;
  padding: 5px 10px;
  border-radius: 5px;
  margin: 0;
}

.benign p {
  font-weight: bold;
}
</style>
