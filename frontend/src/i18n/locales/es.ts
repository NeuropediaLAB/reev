/**
 * Spanish translations. This is the DEFAULT locale of neuropediaLAB-REEV.
 * Keep the key set in sync with `en.ts` (the source of truth).
 */
const es: Record<string, unknown> = {
  app: {
    title: 'neuropediaLAB-REEV Explica y Evalúa Variantes',
    loading: 'Cargando neuropediaLAB-REEV...'
  },
  common: {
    close: 'Cerrar',
    cancel: 'Cancelar',
    save: 'Guardar',
    delete: 'Eliminar',
    edit: 'Editar',
    add: 'Añadir',
    search: 'Buscar',
    loading: 'Cargando...',
    error: 'Error',
    noData: 'No hay datos disponibles',
    hide: 'Ocultar',
    show: 'Mostrar',
    goHome: 'Volver al inicio'
  },
  language: {
    switch: 'Idioma'
  },
  nav: {
    home: 'Inicio',
    about: 'Acerca de',
    contact: 'Contacto',
    privacy: 'Política de privacidad',
    terms: 'Términos de uso',
    dbMonitor: 'Monitor de BDs',
    exomeAdvisor: 'Exome Advisor',
    docs: 'Inicio rápido',
    logout: 'Cerrar sesión',
    login: 'Iniciar sesión',
    profile: 'Perfil'
  },
  searchBar: {
    placeholder: 'Busca variante o gen',
    go: 'Ir'
  },
  bookmarkListItem: {
    loginHint: 'Marcadores disponibles tras iniciar sesión',
    bookmark: 'Marcador'
  },
  caseInfo: {
    title: 'Información del caso',
    intro:
      'Puedes guardar aquí información sobre tu caso actual. Los términos HPO se usarán para priorizar genes mediante el algoritmo CADA. A la derecha verás todos los genes de enfermedad conocidos ordenados por su puntuación CADA. También verás el rango en la sección de detalles de cada gen.',
    localStorageHint:
      'Como no has iniciado sesión, guardaremos la información del caso en el almacenamiento local del navegador.',
    pseudonym: 'Seudónimo',
    disease: 'Enfermedad',
    diseaseHint: 'Empieza a escribir para buscar enfermedades OMIM',
    hpoTerms: 'Términos HPO',
    inheritance: 'Herencia',
    affectedFamilyMembers: 'Familiares afectados',
    familySegregation: 'Segregación familiar',
    sex: 'Sexo',
    ageOfOnset: 'Edad de inicio (meses)',
    ageOfOnsetMustBeNumber: 'La edad de inicio debe ser un número',
    ethnicity: 'Etnia',
    zygosity: 'Cigosidad',
    saveChanges: 'Guardar cambios',
    closeWindow: 'Cerrar ventana',
    deleteCase: 'Eliminar información del caso',
    cadaRankingTitle: 'Ranking de genes Cada-prio para el HPO actual:',
    cadaRankingHint:
      'Los resultados del ranking de genes aparecerán cuando hayas seleccionado al menos un término HPO.'
  },
  cadaRanking: {
    title: 'Rango gen-fenotipo',
    noHpo: 'Sin términos HPO de caso',
    noRank: 'Sin rango calculado',
    outOf: 'de {count} genes',
    cadaScore: 'Puntuación CADA:'
  },
  clinvarSub: {
    title: 'Envío a ClinVar',
    subtitle: 'Envía tus variantes a ClinVar',
    cancel: 'Cancelar',
    new: 'Nuevo',
    loginRequired:
      'El envío a ClinVar solo está disponible para usuarios con sesión iniciada, ya que necesitas almacenar tu clave API de ClinVar.',
    noOrgs: 'Aún no has registrado ninguna organización de envío.',
    noOrgsHint:
      'Registra al menos una organización de envío con la clave API de ClinVar en el perfil antes de enviar variantes a ClinVar.',
    noSubmissions: 'Aún no hay envíos para esta variante. ¿Quieres crear uno?',
    createSubmission: 'Crear envío',
    stepPrepare: 'Preparar',
    stepDataEntry: 'Introducir datos',
    stepReview: 'Revisar y enviar',
    fixErrors: 'Corregir errores',
    previous: 'Anterior',
    next: 'Siguiente',
    prepareIntro:
      'A continuación, selecciona la organización de envío (y la clave API de ClinVar correspondiente) que quieres usar. También puedes configurar si quieres crear un envío nuevo o actualizar/eliminar uno existente.',
    submittingOrganisation: 'Organización de envío',
    hasScvLabel: 'Quiero actualizar/eliminar un envío existente y tengo un SCV',
    scvLabel: 'SCV del envío existente',
    updateVariant: 'Actualizar variante',
    deleteVariant: 'Eliminar variante',
    deleteReasonIntro:
      'A continuación, puedes indicar un motivo opcional en texto libre para eliminar la variante.',
    reasonLabel: 'Motivo (texto libre)',
    createIntro:
      'A continuación, puedes introducir los detalles del envío. Los campos marcados con asterisco son obligatorios.',
    caseConditions: 'Condiciones del caso',
    conditionParagraph:
      'Junto con la variante, la Condición identificará tu envío. Por ejemplo, puedes enviar una variante como patogénica para la enfermedad A mientras que puede ser benigna para la enfermedad B. Además, puedes especificar varios términos precisos de la Ontología de Fenotipos Humanos (HPO) que describan la condición del paciente.',
    conditionLabel: 'Condición',
    conditionHint:
      "Puedes indicar una enfermedad OMIM. De lo contrario, enviaremos con 'not provided'.",
    hpoTermsLabel: 'Términos HPO',
    hpoHint:
      'Puedes especificar cero o varios términos HPO. Enviar buenas características clínicas hará tu envío más útil para los demás.',
    clinicalSignificance: 'Significancia clínica',
    clinicalSignificanceRequired: 'Significancia clínica*',
    lastEvaluated: 'Evaluado por última vez*',
    optionalComment: 'Comentario opcional',
    alleleInformation: 'Información del alelo',
    alleleOrigin: 'Origen del alelo*',
    modeOfInheritance: 'Modo de herencia*',
    collectionMethod: 'Método de recogida**',
    referenceCopyNumber: 'Número de copia de referencia',
    observedCopyNumber: 'Número de copia observado',
    structVarMethod: 'Método de detección de variantes estructurales',
    deleteConfirmIntro:
      'Confirma la solicitud a ClinVar para eliminar tu envío con la siguiente información. Ten en cuenta que la organización de envío seleccionada y la clave API de ClinVar asociada deben ser las del envío original.',
    scv: 'SCV',
    reason: 'Motivo',
    na: 'N/D',
    submitDeletion: 'Enviar solicitud de eliminación',
    createUpdateIntro: 'Confirma la solicitud a ClinVar para',
    createOrUpdate: 'tu envío con los siguientes datos.',
    originalSubmitterNote:
      'Ten en cuenta que la organización de envío seleccionada y la clave API de ClinVar asociada deben ser las del envío original.',
    metaInformation: 'Información de metadatos',
    operation: 'Operación',
    scvIdentifier: 'Identificador de envío SCV',
    assignedAfterCreation: 'asignado tras la creación',
    notProvided: 'no proporcionado',
    clinicalSignificanceTitle: 'Significancia clínica',
    comment: 'Comentario',
    structuralVariantInformation: 'Información de la variante estructural',
    structVarDetectionMethod: 'Método de detección de variantes estructurales',
    submit: 'Enviar',
    update: 'Actualizar',
    creation: 'Crear',
    request: 'Solicitud',
    scvRequiredMsg: 'Debe proporcionarse si indicas que tienes un SCV',
    invalidScvMsg: 'Debe ser un SCV válido',
    invalidDateMsg: 'Debe ser una fecha válida',
    submitSaved:
      'Tu solicitud de envío se ha guardado en nuestro servidor y se procesará en breve.',
    somethingWentWrong: 'Algo salió mal: {err}'
  },
  clinvarThreadList: {
    headerVariant: 'Variante',
    headerUpdate: 'Actualización',
    headerScv: 'SCV',
    headerOperation: 'Operación',
    headerStatus: 'Estado',
    statusInitial: 'El envío se ha creado pero aún no se ha enviado.',
    statusWaiting: 'El envío está esperando a ser procesado.',
    statusInProgress: 'El trabajo sobre el envío está en curso.',
    statusSuccess: 'El envío se ha procesado correctamente.',
    statusFailed: 'Hubo un error al procesar el envío.',
    opCreate: 'crear',
    opUpdate: 'actualizar',
    opDelete: 'eliminar',
    activities: 'Actividades',
    kind: 'Tipo',
    status: 'Estado',
    timestamp: 'Marca de tiempo',
    request: 'Solicitud',
    payload: 'Contenido',
    response: 'Respuesta',
    na: 'N/D'
  },
  cnvCriteria: {
    evidence: 'Evidencia',
    description: 'Descripción',
    suggestedPoints: 'Puntos sugeridos',
    maxScore: 'Puntuación máxima',
    conflicting: 'Evidencia en conflicto:'
  },
  strucvarAutoAcmgChips: {
    title: 'Auto-ACMG (SV): ',
    none: 'Ningún criterio aplicable'
  },
  seqvarClinsigSummary: {
    predictionTitle: 'Predicción semi-automática de patogenicidad ACMG',
    clear: 'Limpiar',
    resetInterVar: 'Restablecer a InterVar',
    documentation: 'Documentación'
  },
  seqvarClinsig: {
    title: 'Significancia clínica',
    subtitle: 'Predicción semi-automática de patogenicidad',
    grch37Only:
      'La clasificación ACMG de variantes de secuencia la proporciona InterVar. Esto solo funciona con GRCh37 por el momento.',
    basedOnInterVar: 'La clasificación de variantes se basa en InterVar',
    followsAcmg2015: 'que sigue los criterios ACMG 2015',
    interVarPrediction: 'InterVar proporciona la predicción',
    noInterVarPrediction: 'Sin predicción de InterVar',
    terseMode: 'modo resumido',
    failedCriteria: 'criterios fallidos',
    saveToServer: 'Guardar en el servidor',
    loadFromServer: 'Cargar del servidor',
    deleteFromServer: 'Eliminar del servidor',
    warning: 'Aviso:',
    conflictsDetected: 'Se detectaron los siguientes conflictos:',
    conflictBenign: 'Interpretación conflictiva de la variante (benigna vs. patogénica).',
    conflictPvs1Pm4: 'PVS1 y PM4 no pueden aplicarse a la vez.',
    conflictPvs1Pp3: 'PVS1 y PP3 no pueden aplicarse a la vez.',
    conflictPp3StrongPm1Strong: 'PP3_strong y PM1_strong no deben aplicarse a la vez.',
    pathogenicTitle: 'Patogénico',
    benignTitle: 'Benigno',
    criteria: 'Criterio',
    description: 'Descripción',
    error: 'Ups, hubo un error: {err}',
    wInterVar: 'wInterVar'
  },
  strucvarClinsigSummary: {
    predictionTitle: 'Predicción semi-automática de patogenicidad ACMG',
    withScore: 'con puntuación: {score}',
    resetAuto: 'Restablecer a Auto',
    documentation: 'Documentación'
  },
  strucvarClinsig: {
    title: 'Significancia clínica',
    subtitle: 'Predicción semi-automática de patogenicidad',
    basedOnAutoCnv: 'La clasificación de CNV se basa en AutoCNV',
    followsAcmg2020: 'que sigue los criterios ACMG 2020',
    error: 'Ups, hubo un error: {err}',
    wAutoCnv: 'wAutoCNV',
    conflictsDocumentation: 'documentación de conflictos'
  },
  profileInfo: {
    title: 'Información del perfil',
    userProfile: 'Perfil de usuario',
    email: 'Correo electrónico',
    verifyPrompt:
      'Verifica tu correo electrónico para usar todas las funciones del sitio y conservar la cuenta.',
    orcidEmailNeedsUpdate:
      'OrcID no nos dio acceso a tu correo, así que hemos colocado uno temporal que deberás actualizar y verificar.',
    updateEmail: 'Actualizar correo',
    verifyEmail: 'Verificar correo',
    updateEmailSubtitle: 'Actualiza tu dirección de correo y solicita la verificación.',
    updateEmailAndVerify: 'Actualizar correo y solicitar verificación',
    accountStatus: 'Estado de la cuenta',
    verifiedEmail: 'correo verificado',
    isSuperuser: 'es superusuario',
    activeUser: 'usuario activo',
    signInOptions: 'Opciones de inicio de sesión',
    orcidConnected: 'Tu OrcID se ha conectado correctamente.',
    orcidNotConnected: 'Aún no hay OrcID conectado. Haz clic para conectar tu OrcID.',
    lsriConnected: 'Tu cuenta de LifeScience RI se ha conectado correctamente.',
    lsriNotConnected: 'LifeScience RI aún no está conectado. Haz clic para conectar.'
  },
  profileBookmarks: {
    title: 'Tus marcadores',
    empty: 'Aún no tienes marcadores.'
  },
  profileCase: {
    selectDiseases: 'Selecciona una o varias enfermedades',
    selectHpo: 'Selecciona uno o varios términos HPO',
    errorLoading: 'Error al cargar los datos.',
    initialState: 'Estado inicial'
  },
  profileOrgs: {
    title: 'Organizaciones ClinVar',
    registerSubtitle: 'Registra aquí las claves API de ClinVar',
    label: 'Etiqueta',
    token: 'Token',
    tokenKeepHint: 'Déjalo vacío para no cambiarlo',
    actions: 'Acciones',
    create: 'Crear',
    edit: 'Editar',
    reallyDelete: '¿Seguro que quieres eliminar? ¡Esta acción no se puede deshacer!',
    yesDelete: 'Sí, eliminar',
    noCancel: 'No, cancelar'
  },
  profileSeqvarAcmg: {
    title: 'Interpretación ACMG de variantes de secuencia',
    noRatings: 'No hay valoraciones ACMG disponibles.',
    variantName: 'Nombre de la variante',
    activeCriteria: 'Criterios activos'
  },
  profileTestEmail: {
    title: 'Enviar correo de prueba',
    emailRecipient: 'Destinatario del correo',
    send: 'Enviar correo de prueba'
  },
  profileStrucvarAcmg: {
    title: 'Interpretación ACMG de variantes estructurales',
    comingSoon: 'Interpretaciones ACMG de variantes estructurales próximamente.'
  },
  profileSubmissionActivity: {
    title: 'Actividad de envíos a ClinVar',
    subtitle: 'Tu actividad de envíos a ClinVar',
    intro:
      'En la parte inferior puedes ver toda tu actividad de envíos. Puedes crear nueva actividad desde las páginas de detalles de variantes de secuencia y estructurales.'
  },
  acmgDocs: {
    title: 'Criterios de valoración ACMG',
    strucvarTitle: 'Criterios de valoración ACMG para variantes estructurales',
    pathogenicCriteria: 'Criterios patogénicos',
    benignCriteria: 'Criterios benignos',
    copyNumberLoss: 'Pérdida de número de copia',
    copyNumberGain: 'Ganancia de número de copia',
    description: 'Descripción',
    hint: 'Pista',
    defaultScore: 'Puntuación por defecto',
    minScore: 'Puntuación mínima',
    maxScore: 'Puntuación máxima',
    conflictingEvidence: 'Evidencia en conflicto'
  },
  geneDetail: {
    gene: 'Gen',
    overview: 'Resumen',
    pathogenicity: 'Patogenicidad',
    conditions: 'Condiciones',
    expression: 'Expresión',
    clinvar: 'ClinVar',
    literature: 'Literatura'
  },
  profileView: {
    subheaderProfile: 'PERFIL',
    subheaderClinvar: 'ENVÍOS CLINVAR',
    subheaderAdmin: 'OPCIONES DE ADMINISTRADOR',
    overview: 'Resumen',
    bookmarks: 'Marcadores',
    caseArchive: 'Archivo de casos',
    acmgSeqvar: 'Variante de secuencia ACMG',
    acmgStrucvar: 'Variante estructural ACMG',
    orgsKeys: 'Organizaciones / Claves',
    submissionActivity: 'Actividad de envíos',
    testEmail: 'Correo de prueba',
    notLoggedIn: 'No has iniciado sesión'
  },
  caseArchiveCard: {
    summary: {
      variants: '{count} variantes',
      followed: '{count} seguidas',
      unreadAlerts: '{count} alertas sin leer',
      lastRun: 'última ejecución: {date} ({changed} modificadas)'
    },
    importBookmarks: 'Importar marcadores',
    reanalyzeCase: 'Reanalizar caso',
    dataVersions: 'Versiones de datos',
    hgvs: {
      label: 'Variante por HGVS (transcrito:c., p. opcional)',
      build: 'Ensamblado',
      gene: 'Gen (opcional)',
      follow: 'Seguir'
    },
    alerts: {
      title: 'Cambios de clasificación',
      markRead: 'Marcar como leída'
    },
    table: {
      label: 'Etiqueta',
      latestAcmg: 'ACMG más reciente',
      lastAnalysed: 'Último análisis',
      followed: 'Seguida'
    },
    history: {
      title: 'Historial ACMG',
      conflicting: 'en conflicto',
      empty: 'Aún no hay historial de clasificación.'
    },
    emptyState:
      'Aún no sigues variantes. Usa «Importar marcadores» para añadir las variantes que marcaste, o sigue una variante desde su página de detalle.',
    loading: 'Cargando archivo de casos…',
    importDialog: {
      body: 'Importa todas las variantes de secuencia marcadas de este usuario al archivo de casos. Las variantes ya seguidas nunca se duplican; con «sobrescribir», las variantes ya seguidas pero actualmente no seguidas se reactivan.',
      import: 'Importar',
      importOverwrite: 'Importar + sobrescribir'
    },
    dataVersionsDialog: {
      title: 'Versiones de datos de referencia',
      source: 'Fuente',
      version: 'Versión',
      firstSeen: 'Primera vez visto',
      empty: 'Aún no se han registrado versiones de datos.'
    },
    error: {
      unknown: 'Error desconocido',
      noCaseInfo: 'No hay información del caso disponible.'
    }
  },
  seqvarDetails: {
    jumpIgv: 'Saltar al IGV local',
    noGene: 'Sin gen',
    variant: 'Variante',
    variantDetails: 'Detalles de la variante',
    invalidSeqvar: 'Descripción de variante de secuencia no válida "{desc}": {err}',
    invalidOrig: 'Entrada original no válida "{orig}".',
    igvError:
      'No se pudo conectar con el IGV. Asegúrate de que el IGV esté en ejecución e inténtalo de nuevo.',
    consequences: 'Consecuencias',
    scores: 'Puntuaciones',
    frequencies: 'Frecuencias',
    tools: 'Herramientas',
    beaconNetwork: 'Red de beacons',
    variantValidator: 'VariantValidator'
  },
  strucvarDetails: {
    list: 'Lista',
    genomeBrowser: 'Navegador del genoma',
    invalidStrucvar: 'Descripción de variante estructural no válida "{desc}": {err}'
  },
  header: {
    caseInfo: 'Información de caso',
    themeToggle: 'Alternar entre tema claro y oscuro.'
  },
  footer: {
    developedBy: 'Desarrollado por BIH CUBI. Para soporte y comentarios, contacta con',
    nameAndVersion: 'neuropediaLAB-REEV Explica y Evalúa Variantes',
    termsOfUse: 'Términos de uso',
    privacyPolicy: 'Política de privacidad'
  },
  terms: {
    title: 'Términos de uso',
    intendedUseTitle: 'Uso previsto',
    intendedUseText: 'neuropediaLAB-REEV es un software solo para uso en investigación',
    disclaimerTitle: 'Aviso legal',
    disclaimerBody:
      'La información de este sitio web no está destinada a uso diagnóstico directo ni a la toma de decisiones médicas sin revisión por un profesional de genética. Las personas no deben cambiar su comportamiento de salud basándose únicamente en la información contenida en este sitio web. Charité/BIH no verifican de forma independiente la información enviada. Si tienes preguntas sobre la información de este sitio web, consulta a un profesional sanitario.',
    liabilityTitle: 'Exclusión de responsabilidad',
    liabilityBody:
      'El software se proporciona "tal cual", sin garantía de ningún tipo, expresa o implícita, incluidas, entre otras, las garantías de comerciabilidad, idoneidad para un fin particular y no infracción. En ningún caso los autores o titulares de los derechos de autor serán responsables de reclamación alguna, daños u otra responsabilidad, ya sea en una acción contractual, extracontractual o de otro tipo, que surjan de, o en relación con, el software o su uso.',
    cookieTitle: 'Política de cookies',
    cookieBody1:
      'Usamos cookies para almacenar información sobre tu sesión actual en tu ordenador solo después de iniciar sesión. No usamos cookies para rastrear tu uso del sitio web ni para recopilar información personal sobre ti. No compartimos esta información con terceros.',
    cookieBody2:
      'Sin iniciar sesión, cierta funcionalidad solo puede ofrecerse mediante el almacenamiento local de tu navegador, como guardar información de casos.',
    usageTitle: 'Información de uso recopilada',
    usageBody:
      'Recopilamos información sobre tu uso del sitio web, incluidas las páginas que visitas, la hora y fecha de tu visita, el tiempo dedicado a esas páginas y otras estadísticas. Usamos esta información para mejorar el sitio web y comprender mejor cómo lo usa la gente. No compartimos esta información con terceros.',
    postedContentTitle: 'Licencia del contenido publicado',
    postedContentText:
      'La mayor parte de la información que introduces en neuropediaLAB-REEV es privada y no se comparte con terceros.',
    publicText:
      'Sin embargo, parte de la información es pública, como los "comentarios públicos". Dicha información de acceso público se rige por los siguientes términos.',
    ccIntro: 'Todas las contribuciones de usuarios de acceso público se publican bajo la',
    ccLicense: 'licencia Creative Commons Attribution-ShareAlike 4.0'
  },
  contact: {
    title: 'Contacto',
    intro:
      '¡Nos encantaría saber de ti! Puedes contactarnos a través de cualquiera de los siguientes canales:',
    github: 'GitHub',
    email: 'Correo electrónico'
  },
  privacy: {
    title: 'Política de privacidad',
    see: 'Ver',
    bihPolicy: 'política de privacidad del Berlin Institute of Health'
  },
  about: {
    title: 'Acerca de neuropediaLAB-REEV',
    intro:
      'neuropediaLAB-REEV (REEV Explica y Evalúa Variantes) es una herramienta web diseñada para ayudar a clínicos e investigadores en el campo de la genética de enfermedades raras. Esta herramienta facilita a los usuarios información exhaustiva y agregada sobre variantes genómicas.',
    tools:
      'Tanto si eres un profesional médico en busca de información sobre variaciones genéticas como un investigador estudiando enfermedades raras, neuropediaLAB-REEV agiliza tu flujo de trabajo. Nuestra plataforma combina tecnología puntera con interfaces fáciles de usar para que dispongas de los recursos necesarios para tomar decisiones informadas.',
    seqvarSubtitle: 'Variantes de secuencia en neuropediaLAB-REEV',
    seqvarText:
      'La documentación de neuropediaLAB-REEV sobre los Criterios ACMG para Variantes de Secuencia ofrece una guía completa para la clasificación automatizada de variantes de secuencia. Este proceso enfatiza la transparencia para los usuarios, garantizando informes detallados de la evidencia que apoya o contradice cada criterio. Está diseñado para informar de por qué se aplican u omiten determinados criterios en casos específicos, como cuando un criterio invalida otros por la naturaleza de la variante (p. ej., BA1 desactiva todos los demás criterios benignos). Además, la sección de Detalles de Variantes de Secuencia ACMG profundiza en la implementación de estos criterios de clasificación.',
    seqvarSources:
      'En la clasificación de variantes de secuencia se utilizan diversas fuentes. Estas fuentes forman la base del proceso de clasificación, contribuyendo a una evaluación precisa y exhaustiva de las variantes de secuencia.',
    cnvSubtitle: 'Variantes de número de copia (CNV) en neuropediaLAB-REEV',
    cnvText:
      'La sección de Criterios ACMG para CNV de la documentación de neuropediaLAB-REEV describe la implementación de los criterios para CNV, basados en las directrices de Riggs et al. (2020). Estos criterios son esenciales para comprender y clasificar las CNV en el contexto del análisis genético y la investigación de enfermedades raras.',
    cnvOutro:
      'En conjunto, neuropediaLAB-REEV adopta un enfoque meticuloso y transparente tanto para las variantes de secuencia como para las CNV. La plataforma usa fuentes de datos exhaustivas y se atiene a criterios establecidos, manteniéndose como una herramienta valiosa para investigadores y clínicos en genética de enfermedades raras.',
    docsIntro: 'Para información más detallada, visita nuestra',
    docs: 'documentación',
    acknowledgements: 'Reconocimientos:'
  },
  home: {
    tagline: 'neuropediaLAB-REEV evalúa y explica variantes.',
    intro:
      'neuropediaLAB-REEV es una herramienta para ayudarte a interpretar variantes genómicas. Puedes introducir tu consulta sobre genes, variantes pequeñas y variantes estructurales en la barra de búsqueda de abajo. Si es la primera vez que usas neuropediaLAB-REEV, considera consultar nuestras',
    quickstart: 'instrucciones de inicio rápido',
    orOur: 'o nuestro',
    tutorial: 'tutorial',
    noCookies:
      '. Este sitio web no usa cookies más allá de las de sesión para usuarios conectados. neuropediaLAB-REEV es de uso gratuito para todos los usuarios (ver',
    termsOfUse: 'términos de uso',
    github: '). El propio software es de código abierto y se encuentra en',
    githubLabel: 'GitHub',
    queryTitle: 'Introduce la variante/gen para consultar',
    examplesTitle: '¿Necesitas inspiración?',
    examples: {
      genes: 'Genes',
      genesText: 'Busca por símbolo HGNC o por ID de NCBI / ENSEMBL / HGNC',
      sequenceVariants: 'Variantes de secuencia',
      sequenceVariantsText: 'Introduce variantes en notación HGVS, gnomAD o estilo SPDI',
      structuralVariants: 'Variantes estructurales',
      structuralVariantsText: 'Puedes introducir variantes en los formatos siguientes',
      hintHgvsTranscriptSnv: 'SNV de transcripto HGVS',
      hintHgvsTranscriptDeletion: 'Deleción de transcripto HGVS',
      hintHgvsGenomicSnv: 'SNV genómico HGVS',
      hintGnomadStyleVariant: 'Variante estilo gnomAD',
      hintCanonicalSpdi: 'SPDI canónico',
      hintSplicingVariantSpdi: 'Variante de splicing en notación SPDI',
      hintFrameshiftVariantHgvs: 'Variante de corrimiento del marco de lectura en notación HGVS',
      hintXChromosomalSnvGnomad: 'SNV del cromosoma X en notación gnomAD',
      hintInFrameInsertionHgvs: 'Inserción en marco en notación HGVS',
      hintMitochondrialSnvSpdi: 'SNV mitocondrial en notación SPDI',
      hintMitochondrialInsertionGnomad: 'Inserción mitocondrial en notación gnomAD',
      hintDeletionChr17: 'Deleción en chr17',
      hintDuplicationChrX: 'Duplicación en chrX',
      hintIscnNotation: 'Notación ISCN',
      hintShorterIscn: 'ISCN abreviado'
    }
  },
  loginView: {
    tagline: 'REEV Explica y Evalúa Variantes',
    agree: 'Al iniciar sesión, aceptas nuestros',
    termsOfUse: 'términos de uso',
    loginWith: 'Iniciar sesión con...',
    lifescience: 'LifeSciene Research Infrastructure',
    lifescienceText:
      'Los miembros de la Academia de la Unión Europea pueden iniciar sesión con su cuenta organizacional...',
    orcid: 'OrcID',
    orcidText: 'Inicia sesión con tu cuenta OrcID...',
    loginWithGeneric: 'Iniciar sesión con {provider}',
    back: 'Atrás',
    account: 'Cuenta',
    emailPlaceholder: 'Dirección de correo electrónico',
    password: 'Contraseña',
    passwordPlaceholder: 'Introduce tu contraseña',
    localAccountOnly:
      'Solo creamos cuentas locales en casos especiales. Lo más probable es que necesites iniciar sesión con OrcID arriba.',
    logIn: 'Iniciar sesión',
    redirecting: 'Redirigiendo al proveedor externo...',
    loginSuccess: 'Inicio de sesión correcto, redirigiendo...',
    loginFailed: 'No se pudo iniciar sesión, inténtalo de nuevo.'
  },
  notFound: {
    title: '404 - Página no encontrada',
    text: '¡Ups! La página que buscas no existe.',
    goHome: 'Volver a la página de inicio'
  },
  verifyEmail: {
    waiting: 'Esperando a que cargue la página...'
  },
  queryView: {
    backHome: 'Volver al inicio',
    resultsTitle: 'Resultados de búsqueda de genes',
    foundMultiple: 'Se encontró más de un gen para',
    noResults:
      'Sin resultados para la consulta "{q}". ¿Tienes un error tipográfico en tu descripción HGVS?',
    invalidPos: 'Posición no válida en "{q}": {err}',
    queryFailed: 'La consulta "{q}" falló: {err}'
  },
  acmgSeqvarDefs: {
    PVS1: {
      hint: 'Variante nula',
      description:
        'Variante nula (nonsense, desplazamiento del marco de lectura, sitios de splicing canónicos ±1 o 2, codón de iniciación, deleción de un exón o varios) en un gen donde la LOF es un mecanismo conocido de enfermedad. ¡Precaución! PVS1 entra en conflicto con PM4 y PP3. Usar como fuerte si no está sujeta a NMD pero >10% de la proteína está afectada.'
    },
    PS1: {
      hint: 'Literatura: este intercambio de AA',
      description:
        'Mismo cambio de aminoácido que una variante patogénica previamente establecida, independientemente del cambio de nucleótido. PRECAUCIÓN: no aplicable para el mismo cambio de nucleótido; para el mismo cambio de nucleótido usar PS4.'
    },
    PS2: {
      hint: 'De novo confirmado',
      description:
        'De novo (maternidad y paternidad confirmadas) en un paciente con la enfermedad y sin historia familiar'
    },
    PS3: {
      hint: 'Respaldada por estudios funcionales',
      description:
        'Estudios funcionales bien establecidos in vitro o in vivo que respaldan un efecto dañino sobre el gen o el producto génico'
    },
    PS4: {
      hint: 'Prevalencia en controles de la enfermedad',
      description:
        'La prevalencia de la variante en individuos afectados está significativamente aumentada comparada con la prevalencia en controles'
    },
    PM1: {
      hint: 'Variante en hotspot (sentido erróneo)',
      description:
        'Situada en un hotspot mutacional y/o dominio funcional crítico y bien establecido (p. ej., sitio activo de una enzima) sin variación benigna'
    },
    PM2: {
      hint: 'Rara; &lt; 1:20,000 en ExAC',
      description:
        'Ausente en controles (o a frecuencia extremadamente baja si es recesiva) en Exome Sequencing Project, 1000 Genomes Project o Exome Aggregation Consortium. Nueva recomendación: usar solo en nivel de apoyo.'
    },
    PM3: {
      hint: 'AR: en trans con patogénica conocida',
      description: 'Para trastornos recesivos, detectada en trans con una variante patogénica'
    },
    PM4: {
      hint: 'Cambio de longitud de proteína',
      description:
        'La longitud de la proteína cambia como resultado de deleciones/insertiones en marco en una región no repetitiva o variantes stop-loss. No usar en combinación con PVS1 o PP3.'
    },
    PM5: {
      hint: 'Literatura: intercambio de AA en la misma posición',
      description:
        'Cambio de sentido erróneo novel en un residuo de aminoácido donde antes se ha observado un cambio de sentido erróneo diferente determinado como patogénico'
    },
    PM6: {
      hint: 'De novo asumido',
      description: 'De novo asumido, pero sin confirmación de paternidad y maternidad'
    },
    PP1: {
      hint: 'Cosegrega en la familia',
      description:
        'Cosegregación con la enfermedad en múltiples miembros familiares afectados en un gen conocido definitivamente como causante de la enfermedad'
    },
    PP2: {
      hint: 'Pocas variantes de sentido erróneo en el gen',
      description:
        'Variante de sentido erróneo en un gen con una baja tasa de variación benigna de sentido erróneo y en el que las variantes de sentido erróneo son un mecanismo común de enfermedad'
    },
    PP3: {
      hint: 'Patogénico predicho >= 2',
      description:
        'Múltiples líneas de evidencia computacional respaldan un efecto deletéreo sobre el gen o el producto génico (conservación, evolución, impacto en splicing, etc.). No usar en combinación con PVS1 o PM4.'
    },
    PP4: {
      hint: 'Fenotipo/pedigree coincide con el gen',
      description:
        'El fenotipo del paciente o la historia familiar son altamente específicos para una enfermedad con una única etiología genética'
    },
    BA1: {
      hint: 'Frecuencia alélica > 5%',
      description:
        'La frecuencia alélica es >5% en Exome Sequencing Project, 1000 Genomes Project o Exome Aggregation Consortium'
    },
    BS1: {
      hint: 'Enfermedad: frecuencia alélica demasiado alta',
      description: 'La frecuencia alélica es mayor de la esperada para el trastorno'
    },
    BS2: {
      hint: 'Observada en individuo sano',
      description:
        'Observada en un individuo adulto sano para un trastorno recesivo (homocigoto), dominante (heterocigoto) o ligado al X (hemizigoto), con penetrancia completa esperada a una edad temprana'
    },
    BS3: {
      hint: 'Estudios funcionales: benigno',
      description:
        'Estudios funcionales bien establecidos in vitro o in vivo muestran ningún efecto dañino sobre la función de la proteína o el splicing'
    },
    BS4: {
      hint: 'Falta de segregación',
      description: 'Falta de segregación en miembros afectados de una familia'
    },
    BP1: {
      hint: 'Sentido erróneo en gen con truncantes',
      description:
        'Variante de sentido erróneo en un gen donde principalmente las variantes truncantes son conocidas como causantes de enfermedad'
    },
    BP2: {
      hint: 'Otra variante es la causante',
      description:
        'Observada en trans con una variante patogénica para un gen/trastorno dominante de penetrancia completa u observada en cis con una variante patogénica en cualquier patrón de herencia'
    },
    BP3: {
      hint: 'Indel en marco en repetición',
      description: 'Deleciones/insertiones en marco en una región repetitiva sin función conocida'
    },
    BP4: {
      hint: 'Predicción: benigno',
      description:
        'Múltiples líneas de evidencia computacional sugieren ningún impacto en el gen o el producto génico (conservación, evolución, impacto en splicing, etc.)'
    },
    BP5: {
      hint: 'Gen diferente en otro caso',
      description:
        'Variante encontrada en un caso con una base molecular alternativa para la enfermedad'
    },
    BP7: {
      hint: 'Silenciosa, sin splicing/conservación',
      description:
        'Variante sinónima (silenciosa) para la cual los algoritmos de predicción de splicing predicen ningún impacto en la secuencia consenso de splicing ni la creación de un nuevo sitio de splicing Y el nucleótido no está altamente conservado'
    }
  },
  acmgCnvDefs: {
    L1A: {
      hint: 'Contenido de la pérdida de número de copia',
      description:
        'Contiene elementos codificantes de proteínas u otros elementos funcionalmente importantes conocidos.'
    },
    L1B: {
      hint: '[Proporcionar una pista]',
      description:
        'NO contiene elementos codificantes de proteínas ni ningún elemento funcionalmente importante conocido.'
    },
    L2A: {
      hint: 'Superposición con genes HI ESTABLECIDOS o regiones genómicas y consideración del motivo de la derivación',
      description: 'Superposición completa de un gen HI establecido o región genómica.'
    },
    L2B: {
      hint: 'Continuar evaluación',
      description: 'Superposición parcial de una región genómica HI establecida.'
    },
    'L2C-1': {
      hint: 'Rango: 0.45 - 1.0',
      description:
        "Superposición parcial con el extremo 5' de un gen HI establecido (el extremo 3' del gen no está involucrado) y la secuencia codificante está involucrada."
    },
    'L2C-2': {
      hint: 'Rango: 0.45 - 1.0',
      description:
        "Superposición parcial con el extremo 5' de un gen HI establecido (el extremo 3' del gen no está involucrado) y solo está involucrada la 5' UTR."
    },
    'L2D-1': {
      hint: 'Continuar evaluación',
      description:
        "Superposición parcial con el extremo 3' de un gen HI establecido (el extremo 5' del gen no está involucrado) y solo está involucrada la región no traducida 3'."
    },
    'L2D-2': {
      hint: 'Rango: 0.45 - 0.9',
      description:
        "Superposición parcial con el extremo 3' de un gen HI establecido (el extremo 5' del gen no está involucrado) y solo está involucrado el último exón. Se han reportado otras variantes patogénicas establecidas en este exón."
    },
    'L2D-3': {
      hint: 'Rango: 0.3 - 0.45',
      description:
        "Superposición parcial con el extremo 3' de un gen HI establecido (el extremo 5' del gen no está involucrado) y solo está involucrado el último exón. No se han reportado otras variantes patogénicas establecidas en este exón."
    },
    'L2D-4': {
      hint: 'Rango: 0.45 - 1.0',
      description:
        "Superposición parcial con el extremo 3' de un gen HI establecido (el extremo 5' del gen no está involucrado) e incluye otros exones además del último exón. Se espera que ocurra decaimiento mediado por nonsense."
    },
    L2E: {
      hint: 'Ver las especificaciones PVS1 del grupo de trabajo ClinGen SVI',
      description:
        'Ambos puntos de ruptura están dentro del mismo gen (CNV intragénica; variante de secuencia a nivel génico).'
    },
    L2F: {
      hint: 'Superposición con genes benignos ESTABLECIDOS o regiones genómicas',
      description: 'Completamente contenida dentro de una región de CNV benigna establecida.'
    },
    L2G: {
      hint: 'Continuar evaluación',
      description:
        'Se superpone con una CNV benigna establecida, pero incluye material genómico adicional.'
    },
    L2H: {
      hint: 'Predictores de insuficiencia haploide',
      description: 'Dos o más predictores de HI sugieren que AL MENOS UN gen en el intervalo es HI.'
    },
    L3A: {
      hint: 'Número de genes RefSeq codificantes de proteínas total o parcialmente incluidos en la pérdida de número de copia',
      description: '0-24 genes.'
    },
    L3B: {
      hint: '',
      description: '25-34 genes.'
    },
    L3C: {
      hint: '',
      description: '35+ genes.'
    },
    L4A: {
      hint: 'De novo confirmado: 0.45 puntos cada uno; de novo asumido: 0.30 puntos cada uno (rango: 0.15 a 0.45)',
      description:
        'El probando reportado tiene una deleción completa o una variante LOF dentro de un gen abarcado por la pérdida de número de copia observada O una pérdida de número de copia superpuesta similar en contenido genómico a la pérdida observada Y el fenotipo reportado es altamente específico y relativamente único del gen o región genómica.'
    },
    L4B: {
      hint: 'De novo confirmado: 0.30 puntos cada uno; de novo asumido: 0.15 puntos cada uno (rango: 0 a 0.45)',
      description:
        'El probando reportado tiene una deleción completa o una variante LOF dentro de un gen abarcado por la pérdida de número de copia observada O una pérdida de número de copia superpuesta similar en contenido genómico a la pérdida observada Y el fenotipo reportado es consistente con el gen/región genómica, es altamente específico, pero no necesariamente único del gen/región genómica.'
    },
    L4C: {
      hint: 'De novo confirmado: 0.15 puntos cada uno; de novo asumido: 0.10 puntos cada uno (rango: 0 a 0.30)',
      description:
        'El probando reportado tiene una deleción completa o una variante LOF dentro de un gen abarcado por la pérdida de número de copia observada O una pérdida de número de copia superpuesta similar en contenido genómico a la pérdida observada Y el fenotipo reportado es consistente con el gen/región genómica, pero no altamente específico y/o con alta heterogeneidad genética.'
    },
    L4D: {
      hint: 'Evidencia de caso individual — fenotipo inconsistente (rango: 0 a -0.3)',
      description:
        'El probando reportado tiene una deleción completa o una variante LOF dentro de un gen abarcado por la pérdida de número de copia observada O una pérdida de número de copia superpuesta similar en contenido genómico a la pérdida observada Y el fenotipo reportado NO es consistente con lo esperado para el gen/región genómica o no es consistente en general.'
    },
    L4E: {
      hint: 'Evidencia de caso individual — herencia desconocida (rango: 0 a 0.15)',
      description:
        'El probando reportado tiene un fenotipo altamente específico consistente con el gen/región genómica, pero la herencia de la variante es desconocida.'
    },
    L4F: {
      hint: 'Evidencia de caso individual — segregación entre miembros familiares afectados de manera similar',
      description: '3-4 segregaciones observadas.'
    },
    L4G: {
      hint: '',
      description: '5-6 segregaciones observadas.'
    },
    L4H: {
      hint: '',
      description: '7+ segregaciones observadas.'
    },
    L4I: {
      hint: 'Evidencia de caso individual — no segregaciones: -0.45 puntos por familia (rango: 0 a -0.45)',
      description:
        'La variante NO se encuentra en otro individuo de la familia del probando AFECTADO con un fenotipo consistente, específico y bien definido (sin fenocopias conocidas).'
    },
    L4J: {
      hint: '-0.30 puntos por familia (rango: 0 a -0.30)',
      description:
        'La variante SÍ se encuentra en otro individuo de la familia del probando NO AFECTADO con el fenotipo específico y bien definido observado en el probando.'
    },
    L4K: {
      hint: '-0.15 puntos por familia (rango: 0 a -0.15)',
      description:
        'La variante SÍ se encuentra en otro individuo de la familia del probando NO AFECTADO con el fenotipo inespecífico observado en el probando'
    },
    L4L: {
      hint: 'Evidencia caso-control y de población. 0.45 por estudio (rango: 0 a 0.45 por estudio)',
      description:
        'Aumento estadísticamente significativo entre las observaciones en casos (con fenotipo consistente, específico y bien definido) comparado con controles.'
    },
    L4M: {
      hint: '0.30 por estudio (rango: 0 a 0.30 por estudio)',
      description:
        'Aumento estadísticamente significativo entre las observaciones en casos (sin fenotipo consistente, inespecífico O fenotipo desconocido) comparado con controles.'
    },
    L4N: {
      hint: '-0.90 (por estudio) (rango: 0 a -0.90 por estudio)',
      description:
        'Ninguna diferencia estadísticamente significativa entre las observaciones en casos y controles.'
    },
    L4O: {
      hint: '(rango: 0 a -1)',
      description: 'Superposición con variación poblacional común.'
    },
    L5A: {
      hint: 'La pérdida de número de copia observada es de novo. Usar las categorías de puntuación de novo de la sección 4 (4A-4D) para determinar la puntuación',
      description:
        'Usar la categoría apropiada de la sección de puntuación de novo en la sección 4.'
    },
    L5B: {
      hint: 'La pérdida de número de copia observada es heredada. (rango: 0 a -0.45)',
      description:
        'Paciente con fenotipo específico y bien definido y sin historia familiar. La CNV se hereda de un progenitor aparentemente no afectado.'
    },
    L5C: {
      hint: '(rango: 0 a -0.30)',
      description:
        'Paciente con fenotipo inespecífico y sin historia familiar. La CNV se hereda de un progenitor aparentemente no afectado.'
    },
    L5D: {
      hint: 'Usar las categorías de puntuación de segregación de la sección 4 (4F-4H) para determinar la puntuación',
      description:
        'La CNV segrega con un fenotipo consistente observado en la familia del paciente.'
    },
    L5E: {
      hint: 'Pérdida de número de copia observada — no segregaciones. Usar las categorías de puntuación de no segregación de la sección 4 (4I-4K) para determinar la puntuación',
      description: 'Usar la categoría apropiada de la sección de no segregación en la sección 4.'
    },
    L5F: {
      hint: 'Otro',
      description: 'La información de herencia no está disponible o no es informativa.'
    },
    L5G: {
      hint: '(rango: 0 a 0.15)',
      description:
        'La información de herencia no está disponible o no es informativa. El fenotipo del paciente es inespecífico, pero consistente con lo descrito en casos similares.'
    },
    L5H: {
      hint: '(rango: 0 a 0.30)',
      description:
        'La información de herencia no está disponible o no es informativa. El fenotipo del paciente es altamente específico y consistente con lo descrito en casos similares.'
    },
    G1A: {
      hint: 'Contenido de la ganancia de número de copia (continuar evaluación)',
      description:
        'Contiene elementos codificantes de proteínas u otros elementos funcionalmente importantes conocidos.'
    },
    G1B: {
      hint: '',
      description:
        'NO contiene elementos codificantes de proteínas ni ningún elemento funcionalmente importante conocido.'
    },
    G2A: {
      hint: 'Superposición con genes TS ESTABLECIDOS o regiones genómicas',
      description:
        'Superposición completa; el gen TS o la región crítica mínima está completamente contenida dentro de la ganancia de número de copia observada.'
    },
    G2B: {
      hint: 'Continuar evaluación',
      description:
        'Superposición parcial de una región TS establecida • La CNV observada NO contiene el gen causante conocido o la región crítica para esta región genómica TS establecida O • No está claro si el gen causante conocido o la región crítica está afectado O • No se ha establecido un gen causante o región crítica específico para esta región genómica TS.'
    },
    G2C: {
      hint: 'Superposición con genes de ganancia de número de copia benigna ESTABLECIDA o regiones genómicas',
      description:
        'Idéntica en contenido génico a la ganancia de número de copia benigna establecida.'
    },
    G2D: {
      hint: '',
      description:
        'Menor que la ganancia de número de copia benigna establecida, el/los punto(s) de ruptura no interrumpen genes codificantes de proteínas.'
    },
    G2E: {
      hint: 'Continuar evaluación',
      description:
        'Menor que la ganancia de número de copia benigna establecida, el/los punto(s) de ruptura potencialmente interrumpen un gen codificante de proteínas.'
    },
    G2F: {
      hint: '(rango: 0 a -1)',
      description:
        'Mayor que la ganancia de número de copia benigna conocida, no incluye genes codificantes de proteínas adicionales.'
    },
    G2G: {
      hint: 'Continuar evaluación',
      description:
        'Se superpone con una ganancia de número de copia benigna pero incluye material genómico adicional.'
    },
    G2H: {
      hint: 'Superposición con gen(s) HI ESTABLECIDO(s). Continuar evaluación',
      description:
        'Gen HI completamente contenido dentro de la ganancia de número de copia observada.'
    },
    G2I: {
      hint: 'Punto(s) de ruptura dentro de genes HI ESTABLECIDOS. Ver las especificaciones PVS1 del grupo de trabajo ClinGen SVI • PVS1 = 0.90 (Rango: 0.45 a 0.90) • PVS1_Fuerte = 0.45 (Rango: 0.30 a 0.90) • N/A = 0 (Continuar evaluación)',
      description:
        'Ambos puntos de ruptura están dentro del mismo gen (variante de secuencia a nivel génico, posiblemente resultante en pérdida de función [LOF]).'
    },
    G2J: {
      hint: 'Continuar evaluación',
      description:
        'Un punto de ruptura está dentro de un gen HI establecido, el fenotipo del paciente es inconsistente con lo esperado para la LOF de ese gen O desconocido.'
    },
    G2K: {
      hint: '',
      description:
        'Un punto de ruptura está dentro de un gen HI establecido, el fenotipo del paciente es altamente específico y consistente con lo esperado para la LOF de ese gen.'
    },
    G2L: {
      hint: 'Puntos de ruptura dentro de otro(s) gen(s). Continuar evaluación',
      description:
        'Uno o ambos puntos de ruptura están dentro de gen(s) sin significancia clínica establecida.'
    },
    G3A: {
      hint: 'Número de genes RefSeq codificantes de proteínas total o parcialmente incluidos en la ganancia de número de copia',
      description: '0-34 genes.'
    },
    G3B: {
      hint: '',
      description: '35-49 genes.'
    },
    G3C: {
      hint: '',
      description: '50+ genes.'
    },
    G4A: {
      hint: 'De novo confirmado: 0.45 puntos cada uno, de novo asumido: 0.30 puntos cada uno (rango: 0.15 a 0.45)',
      description:
        'El probando reportado tiene una duplicación completa de uno o más genes dentro de la ganancia de número de copia observada O una ganancia de número de copia superpuesta similar en contenido genómico a la ganancia observada Y el fenotipo reportado es altamente específico y relativamente único del gen o región genómica.'
    },
    G4B: {
      hint: 'De novo confirmado: 0.30 puntos cada uno, de novo asumido: 0.15 puntos cada uno (rango: 0 a 0.45)',
      description:
        'El probando reportado tiene una duplicación completa de uno o más genes dentro de la ganancia de número de copia observada O una ganancia de número de copia superpuesta similar en contenido genómico a la ganancia observada Y el fenotipo reportado es consistente con el gen/región genómica, es altamente específico, pero no necesariamente único del gen/región genómica.'
    },
    G4C: {
      hint: 'De novo confirmado: 0.15 puntos cada uno, de novo asumido: 0.10 puntos cada uno (rango: 0 a 0.30)',
      description:
        'El probando reportado tiene una duplicación completa de uno o más genes dentro de la ganancia de número de copia observada O una ganancia de número de copia superpuesta similar en contenido genómico a la ganancia observada Y el fenotipo reportado es consistente con el gen/región genómica, pero no altamente específico y/o con alta heterogeneidad genética.'
    },
    G4D: {
      hint: 'Evidencia de caso individual — fenotipo inconsistente. 0 puntos cada uno (rango: 0 a -0.30)',
      description:
        'El probando reportado tiene una duplicación completa de uno o más genes dentro de la ganancia de número de copia observada O una ganancia de número de copia superpuesta similar en contenido genómico a la ganancia observada Y el fenotipo reportado NO es consistente con el gen/región genómica o no es consistente en general.'
    },
    G4E: {
      hint: 'Evidencia de caso individual — herencia desconocida. 0.10 puntos cada uno (rango: 0 a 0.15)',
      description:
        'El probando reportado tiene un fenotipo altamente específico consistente con el gen/región genómica, pero la herencia de la variante es desconocida.'
    },
    G4F: {
      hint: 'Evidencia de caso individual — segregación entre miembros familiares afectados de manera similar',
      description: '3-4 segregaciones observadas.'
    },
    G4G: {
      hint: 'Ninguno',
      description: '5-6 segregaciones observadas.'
    },
    G4H: {
      hint: 'Ninguno',
      description: '7+ segregaciones observadas.'
    },
    G4I: {
      hint: 'Evidencia de caso individual — no segregaciones. -0.45 puntos por familia (rango: 0 a -0.45)',
      description:
        'La variante NO se encuentra en otro individuo de la familia del probando AFECTADO con un fenotipo consistente, específico y bien definido (sin fenocopias conocidas).'
    },
    G4J: {
      hint: '-0.30 puntos por familia (rango: 0 a -0.30)',
      description:
        'La variante SÍ se encuentra en otro individuo de la familia del probando NO AFECTADO con el fenotipo específico y bien definido observado en el probando.'
    },
    G4K: {
      hint: '-0.15 puntos por familia (rango: 0 a -0.15)',
      description:
        'La variante SÍ se encuentra en otro individuo de la familia del probando NO AFECTADO con el fenotipo inespecífico observado en el probando.'
    },
    G4L: {
      hint: 'Evidencia caso-control y de población. 0.45 por estudio (rango: 0 a 0.45 por estudio)',
      description:
        'Aumento estadísticamente significativo entre las observaciones en casos (con fenotipo consistente, específico y bien definido) comparado con controles.'
    },
    G4M: {
      hint: '0.30 por estudio (rango: 0 a 0.30 por estudio)',
      description:
        'Aumento estadísticamente significativo entre las observaciones en casos (con fenotipo consistente, inespecífico o fenotipo desconocido) comparado con controles.'
    },
    G4N: {
      hint: '-0.90 (por estudio) (rango: 0 a -0.90 por estudio)',
      description:
        'Ninguna diferencia estadísticamente significativa entre las observaciones en casos y controles.'
    },
    G4O: {
      hint: '(rango: 0 a -1)',
      description: 'Superposición con variación poblacional común.'
    },
    G5A: {
      hint: 'La ganancia de número de copia observada es de novo. Usar las categorías de puntuación de novo de la sección 4 (4A-4D) para determinar la puntuación',
      description:
        'Usar la categoría apropiada de la sección de puntuación de novo en la sección 4.'
    },
    G5B: {
      hint: 'La ganancia de número de copia observada es heredada. (rango: 0 a -0.45)',
      description:
        'Paciente con un fenotipo específico y bien definido y sin historia familiar. La ganancia de número de copia se hereda de un progenitor aparentemente no afectado.'
    },
    G5C: {
      hint: '(rango: 0 a -0.30)',
      description:
        'Paciente con fenotipo inespecífico y sin historia familiar. La ganancia de número de copia se hereda de un progenitor aparentemente no afectado.'
    },
    G5D: {
      hint: 'Usar las categorías de puntuación de segregación de la sección 4 (4F-4H) para determinar la puntuación',
      description: 'La CNV segrega con fenotipo consistente observado en la familia del paciente.'
    },
    G5E: {
      hint: 'Ganancia de número de copia observada — no segregaciones. Usar las categorías de puntuación de no segregación de la sección 4 (4I-4K) para determinar la puntuación',
      description: 'Usar la categoría apropiada de la sección de no segregación en la sección 4.'
    },
    G5F: {
      hint: 'Ninguno',
      description: 'La información de herencia no está disponible o no es informativa.'
    },
    G5G: {
      hint: '(rango: 0 a 0.15)',
      description:
        'La información de herencia no está disponible o no es informativa. El fenotipo del paciente es inespecífico, pero consistente con lo descrito en casos similares.'
    },
    G5H: {
      hint: '(rango: 0 a 0.30)',
      description:
        'La información de herencia no está disponible o no es informativa. El fenotipo del paciente es altamente específico y consistente con lo descrito en casos similares.'
    }
  }
}

export default es
