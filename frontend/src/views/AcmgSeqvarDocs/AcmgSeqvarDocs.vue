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
  <main :class="mainBackgroundColor">
    <v-container class="docs-view">
      <v-row>
        <v-col>
          <h1>{{ $t('acmgDocs.title') }}</h1>

          <!-- Pathogenic Criteria -->
          <div class="pathogenic">
            <h2>{{ $t('acmgDocs.pathogenicCriteria') }}</h2>
            <ul>
              <li>
                <h3>PVS1 - Variante nula</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Variante nula (nonsense, desplazamiento del
                  marco de lectura, sitios de splicing canónicos ±1 o 2, codón de iniciación,
                  deleción de un exón o varios) en un gen donde la LOF es un mecanismo conocido de
                  enfermedad. ¡Precaución! PVS1 entra en conflicto con PM4 y PP3. Usar como fuerte
                  si no está sujeta a NMD pero >10% de la proteína está afectada.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Variante nula</p>
              </li>
              <li>
                <h3>PS1 - Mismo cambio de aminoácido</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Mismo cambio de aminoácido que una variante
                  patogénica previamente establecida, independientemente del cambio de nucleótido.
                  PRECAUCIÓN: no aplicable para el mismo cambio de nucleótido; para el mismo cambio
                  de nucleótido usar PS4.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Literatura: este intercambio de AA</p>
              </li>
              <li>
                <h3>PS2 - De novo</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: De novo (maternidad y paternidad confirmadas) en
                  un paciente con la enfermedad y sin historia familiar
                </p>
                <p>{{ $t('acmgDocs.hint') }}: De novo confirmado</p>
              </li>
              <li>
                <h3>PS3 - Estudios funcionales bien establecidos</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Estudios funcionales bien establecidos in vitro
                  o in vivo que respaldan un efecto dañino sobre el gen o el producto génico
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Respaldada por estudios funcionales</p>
              </li>
              <li>
                <h3>PS4 - Prevalencia en individuos afectados</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La prevalencia de la variante en individuos
                  afectados está significativamente aumentada comparada con la prevalencia en
                  controles
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Prevalencia en controles de la enfermedad</p>
              </li>
              <li>
                <h3>PM1 - Situado en un hotspot mutacional</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Situada en un hotspot mutacional y/o dominio
                  funcional crítico y bien establecido (p. ej., sitio activo de una enzima) sin
                  variación benigna
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Variante en hotspot (sentido erróneo)</p>
              </li>
              <li>
                <h3>PM2 - Ausente en controles</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Ausente en controles (o a frecuencia
                  extremadamente baja si es recesiva) en Exome Sequencing Project, 1000 Genomes
                  Project o Exome Aggregation Consortium. Nueva recomendación: usar solo en nivel de
                  apoyo.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Rara; &lt; 1:20,000 en ExAC</p>
              </li>
              <li>
                <h3>PM3 - Detectado en trans con una variante patogénica</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Para trastornos recesivos, detectada en trans
                  con una variante patogénica
                </p>
                <p>{{ $t('acmgDocs.hint') }}: AR: en trans con patogénica conocida</p>
              </li>
              <li>
                <h3>PM4 - Cambios de longitud de proteína</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La longitud de la proteína cambia como resultado
                  de deleciones/insertiones en marco en una región no repetitiva o variantes
                  stop-loss. No usar en combinación con PVS1 o PP3.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Cambio de longitud de proteína</p>
              </li>
              <li>
                <h3>PM5 - Cambio de sentido erróneo novel</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Cambio de sentido erróneo novel en un residuo de
                  aminoácido donde antes se ha observado un cambio de sentido erróneo diferente
                  determinado como patogénico
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Literatura: intercambio de AA en la misma posición</p>
              </li>
              <li>
                <h3>PM6 - De novo asumido</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: De novo asumido, pero sin confirmación de
                  paternidad y maternidad
                </p>
                <p>{{ $t('acmgDocs.hint') }}: De novo asumido</p>
              </li>
              <li>
                <h3>PP1 - Cosegregación con la enfermedad</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Cosegregación con la enfermedad en múltiples
                  miembros familiares afectados en un gen conocido definitivamente como causante de
                  la enfermedad
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Cosegrega en la familia</p>
              </li>
              <li>
                <h3>
                  PP2 - Variante de sentido erróneo en un gen con baja variación benigna de sentido
                  erróneo
                </h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Variante de sentido erróneo en un gen con una
                  baja tasa de variación benigna de sentido erróneo y en el que las variantes de
                  sentido erróneo son un mecanismo común de enfermedad
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Pocas variantes de sentido erróneo en el gen</p>
              </li>
              <li>
                <h3>PP3 - Múltiples líneas de evidencia computacional</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Múltiples líneas de evidencia computacional
                  respaldan un efecto deletéreo sobre el gen o el producto génico (conservación,
                  evolución, impacto en splicing, etc.). No usar en combinación con PVS1 o PM4.
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Patogénico predicho >= 2</p>
              </li>
              <li>
                <h3>PP4 - Fenotipo o historia familiar altamente específicos</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: El fenotipo del paciente o la historia familiar
                  son altamente específicos para una enfermedad con una única etiología genética
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Fenotipo/pedigree coincide con el gen</p>
              </li>
            </ul>
          </div>

          <!-- Benign Criteria -->
          <div class="benign">
            <h2>{{ $t('acmgDocs.benignCriteria') }}</h2>
            <ul>
              <li>
                <h3>BA1 - Frecuencia alélica > 5%</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La frecuencia alélica es >5% en Exome Sequencing
                  Project, 1000 Genomes Project o Exome Aggregation Consortium
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Frecuencia alélica > 5%</p>
              </li>
              <li>
                <h3>BS1 - Frecuencia alélica mayor de la esperada</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: La frecuencia alélica es mayor de la esperada
                  para el trastorno
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Enfermedad: frecuencia alélica demasiado alta</p>
              </li>
              <li>
                <h3>BS2 - Observada en un individuo sano</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Observada en un individuo adulto sano para un
                  trastorno recesivo (homocigoto), dominante (heterocigoto) o ligado al X
                  (hemizigoto), con penetrancia completa esperada a una edad temprana
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Observada en individuo sano</p>
              </li>
              <li>
                <h3>BS3 - Estudios funcionales bien establecidos muestran ningún daño</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Estudios funcionales bien establecidos in vitro
                  o in vivo muestran ningún efecto dañino sobre la función de la proteína o el
                  splicing
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Estudios funcionales: benigno</p>
              </li>
              <li>
                <h3>BS4 - Falta de segregación en la familia</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Falta de segregación en miembros afectados de
                  una familia
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Falta de segregación</p>
              </li>
              <li>
                <h3>BP1 - Variante de sentido erróneo en un gen con truncantes</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Variante de sentido erróneo en un gen donde
                  principalmente las variantes truncantes son conocidas como causantes de enfermedad
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Sentido erróneo en gen con truncantes</p>
              </li>
              <li>
                <h3>BP2 - Observada con una variante patogénica</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Observada en trans con una variante patogénica
                  para un gen/trastorno dominante de penetrancia completa u observada en cis con una
                  variante patogénica en cualquier patrón de herencia
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Otra variante es la causante</p>
              </li>
              <li>
                <h3>BP3 - Deleciones/insertiones en marco en repetición</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Deleciones/insertiones en marco en una región
                  repetitiva sin función conocida
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Indel en marco en repetición</p>
              </li>
              <li>
                <h3>BP4 - Múltiples líneas de evidencia computacional sugieren ningún impacto</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Múltiples líneas de evidencia computacional
                  sugieren ningún impacto en el gen o el producto génico (conservación, evolución,
                  impacto en splicing, etc.)
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Predicción: benigno</p>
              </li>
              <li>
                <h3>BP5 - Variante encontrada con base molecular alternativa</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Variante encontrada en un caso con una base
                  molecular alternativa para la enfermedad
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Gen diferente en otro caso</p>
              </li>
              <li>
                <h3>BP7 - Variante sinónima sin impacto en splicing</h3>
                <p>
                  {{ $t('acmgDocs.description') }}: Variante sinónima (silenciosa) para la cual los
                  algoritmos de predicción de splicing predicen ningún impacto en la secuencia
                  consenso de splicing ni la creación de un nuevo sitio de splicing Y el nucleótido
                  no está altamente conservado
                </p>
                <p>{{ $t('acmgDocs.hint') }}: Silenciosa, sin splicing/conservación</p>
              </li>
            </ul>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </main>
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
