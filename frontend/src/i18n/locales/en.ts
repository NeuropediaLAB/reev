/**
 * English translations. Spanish is the default locale, English is the fallback
 * and the "source of truth" for the set of keys. New keys are added here first,
 * then translated into `es.ts`.
 */
const en: Record<string, unknown> = {
  app: {
    title: 'neuropediaLAB-REEV Explains and Evaluates Variants',
    loading: 'Loading neuropediaLAB-REEV...'
  },
  common: {
    close: 'Close',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    search: 'Search',
    loading: 'Loading...',
    error: 'Error',
    noData: 'No data available',
    hide: 'Hide',
    show: 'Show',
    goHome: 'Back to home'
  },
  language: {
    switch: 'Language'
  },
  nav: {
    home: 'Home',
    about: 'About',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    dbMonitor: 'Monitor de BDs',
    exomeAdvisor: 'Exome Advisor',
    docs: 'Quickstart',
    logout: 'Sign out',
    login: 'Sign in',
    profile: 'Profile'
  },
  searchBar: {
    placeholder: 'Search for variant or gene',
    go: 'Go'
  },
  bookmarkListItem: {
    loginHint: 'Bookmarks available after login',
    bookmark: 'Bookmark'
  },
  caseInfo: {
    title: 'Case Information',
    intro:
      'You can store information about your current case here. The HPO terms will be used to prioritize genes using the CADA algorithm. On the right, you will see all known disease genes ranked by their CADA score. Also, you will see the rank in the details section of each gene.',
    localStorageHint:
      'As you are not logged in, we will store the case information in the local browser storage.',
    pseudonym: 'Pseudonym',
    disease: 'Disease',
    diseaseHint: 'Start typing to search for OMIM diseases',
    hpoTerms: 'HPO Terms',
    inheritance: 'Inheritance',
    affectedFamilyMembers: 'Affected Family Members',
    familySegregation: 'Family Segregation',
    sex: 'Sex',
    ageOfOnset: 'Age of Onset (Months)',
    ageOfOnsetMustBeNumber: 'Age of onset must be a number',
    ethnicity: 'Ethnicity',
    zygosity: 'Zygosity',
    saveChanges: 'Save Changes',
    closeWindow: 'Close Window',
    deleteCase: 'Delete Case info',
    cadaRankingTitle: 'Cada-prio gene ranking for current HPO:',
    cadaRankingHint:
      'Gene ranking results will appear once you have selected at least one HPO term.'
  },
  cadaRanking: {
    title: 'Gene-to-Phenotype Rank',
    noHpo: 'No Case HPO terms',
    noRank: 'No Rank Computed',
    outOf: 'out of {count} genes',
    cadaScore: 'CADA score:'
  },
  clinvarSub: {
    title: 'ClinVar Submission',
    subtitle: 'Submit Your Variants To ClinVar',
    cancel: 'Cancel',
    new: 'New',
    loginRequired:
      'ClinVar submission is only enabled for logged in users because you need to store your ClinVar API key.',
    noOrgs: 'You have not yet registered any submitting organizations.',
    noOrgsHint:
      'Please register at least one submitting organization with the ClinVar API key in the profile before submitting variants to ClinVar.',
    noSubmissions: 'No submissions for this variant yet. Do you want to create one?',
    createSubmission: 'Create Submission',
    stepPrepare: 'Prepare',
    stepDataEntry: 'Enter Data',
    stepReview: 'Review & Submit',
    fixErrors: 'Fix Errors',
    previous: 'Previous',
    next: 'Next',
    prepareIntro:
      'Below, select the submitting organisation (and corresponding ClinVar API key) that you want to use. Also, you can configure whether you want to create a new submission or update/delete an existing one.',
    submittingOrganisation: 'Submitting Organisation',
    hasScvLabel: 'I want to update/delete an existing submission and I have an SCV',
    scvLabel: 'SCV of existing submission',
    updateVariant: 'Update Variant',
    deleteVariant: 'Delete Variant',
    deleteReasonIntro:
      'Below, you may provide an optional free-text reason for removing the variant.',
    reasonLabel: 'Free-text reason',
    createIntro:
      'Below, you may enter the details of the submission. The fields marked with an asterisk are required.',
    caseConditions: 'Case Conditions',
    conditionParagraph:
      'Together with the variant, the Condition will identity your submission. For example, you could submit a variant as pathogenic for disease A while it may be benign for disease B. In addition, you can specify a number of fine-grained Human Phenotype Ontology (HPO) terms that describe the patient condition.',
    conditionLabel: 'Condition',
    conditionHint:
      "You may specify an OMIM disease. Otherwise, we will submit with 'not provided'.",
    hpoTermsLabel: 'HPO Terms',
    hpoHint:
      'You can specify zero or multiple HPO terms. Submitting good clinical features will make your submission more useful for others.',
    clinicalSignificance: 'Clinical Significance',
    clinicalSignificanceRequired: 'Clinical Significance*',
    lastEvaluated: 'Last Evaluated*',
    optionalComment: 'Optional Comment',
    alleleInformation: 'Allele Information',
    alleleOrigin: 'Allele Origin*',
    modeOfInheritance: 'Mode of Inheritance*',
    collectionMethod: 'Collection Method**',
    referenceCopyNumber: 'Reference Copy Number',
    observedCopyNumber: 'Observed Copy Number',
    structVarMethod: 'Method for Structural Variant Calling',
    deleteConfirmIntro:
      'Please confirm to request ClinVar to delete your submission given the following information. Note that the selected submitting organisation and associated ClinVar API key must be the submitter of the original submission.',
    scv: 'SCV',
    reason: 'Reason',
    na: 'N/A',
    submitDeletion: 'Submit Deletion Request',
    createUpdateIntro: 'Please confirm to request ClinVar to',
    createOrUpdate: 'your submission with the following data.',
    originalSubmitterNote:
      'Note that the selected submitting organisation and associated ClinVar API key must be the submitter of the original submission.',
    metaInformation: 'Meta Information',
    operation: 'Operation',
    scvIdentifier: 'SCV Submission Identifier',
    assignedAfterCreation: 'assigned after creation',
    notProvided: 'not provided',
    clinicalSignificanceTitle: 'Clinical Signficance',
    comment: 'Comment',
    structuralVariantInformation: 'Structural Variant Information',
    structVarDetectionMethod: 'Structural Variant Detection Method',
    submit: 'Submit',
    update: 'Update',
    creation: 'Creation',
    request: 'Request',
    scvRequiredMsg: 'Must be provided if you say you have a SCV',
    invalidScvMsg: 'Must be a valid SCV',
    invalidDateMsg: 'Must be a valid date',
    submitSaved:
      'Your submission request has been saved on our server and will be processed shortly.',
    somethingWentWrong: 'Something went wrong: {err}'
  },
  clinvarThreadList: {
    headerVariant: 'Variant',
    headerUpdate: 'Update',
    headerScv: 'SCV',
    headerOperation: 'Operation',
    headerStatus: 'Status',
    statusInitial: 'Submission has been created but not submitted yet.',
    statusWaiting: 'Submission is waiting to be processed.',
    statusInProgress: 'Work on submission is in progress.',
    statusSuccess: 'Submission has been processed successfully.',
    statusFailed: 'There was an error in processing the submission.',
    opCreate: 'create',
    opUpdate: 'update',
    opDelete: 'delete',
    activities: 'Activities',
    kind: 'Kind',
    status: 'Status',
    timestamp: 'Timestamp',
    request: 'Request',
    payload: 'Payload',
    response: 'Response',
    na: 'N/A'
  },
  cnvCriteria: {
    evidence: 'Evidence',
    description: 'Description',
    suggestedPoints: 'Suggested points',
    maxScore: 'Max score',
    conflicting: 'Conflicting evidence:'
  },
  strucvarAutoAcmgChips: {
    title: 'Auto-ACMG (SV): ',
    none: 'No applicable criteria'
  },
  seqvarClinsigSummary: {
    predictionTitle: 'Semi-Automated ACMG Pathogenicity Prediction',
    clear: 'Clear',
    resetInterVar: 'Reset to InterVar',
    documentation: 'Documentation'
  },
  seqvarClinsig: {
    title: 'Clinical Significance',
    subtitle: 'Semi-Automated Pathogenicity Prediction',
    grch37Only:
      'Sequence variant ACMG classification is provided by InterVar. This only works for GRCh37 at the moment.',
    basedOnInterVar: 'Classification of variants is based on InterVar',
    followsAcmg2015: 'which follows the ACMG 2015 criteria',
    interVarPrediction: 'InterVar provides prediction',
    noInterVarPrediction: 'No InterVar prediction',
    terseMode: 'terse mode',
    failedCriteria: 'failed criteria',
    saveToServer: 'Save to Server',
    loadFromServer: 'Load from Server',
    deleteFromServer: 'Delete from Server',
    warning: 'Warning:',
    conflictsDetected: 'The following conflicts were detected:',
    conflictBenign: 'Conflicting interpretation of variant (benign vs. pathogenic).',
    conflictPvs1Pm4: 'PVS1 and PM4 cannot be applied at the same time.',
    conflictPvs1Pp3: 'PVS1 and PP3 cannot be applied at the same time.',
    conflictPp3StrongPm1Strong: 'PP3_strong and PM1_strong should not be applied at the same time.',
    pathogenicTitle: 'Pathogenic',
    benignTitle: 'Benign',
    criteria: 'Criteria',
    description: 'Description',
    error: 'Ooops, there was an error: {err}',
    wInterVar: 'wInterVar'
  },
  strucvarClinsigSummary: {
    predictionTitle: 'Semi-Automated ACMG Pathogenicity Prediction',
    withScore: 'with score: {score}',
    resetAuto: 'Reset to Auto',
    documentation: 'Documentation'
  },
  strucvarClinsig: {
    title: 'Clinical Significance',
    subtitle: 'Semi-Automated Pathogenicity Prediction',
    basedOnAutoCnv: 'Classification of CNVs is based on AutoCNV',
    followsAcmg2020: 'which follows the ACMG 2020 criteria',
    error: 'Ooops, there was an error: {err}',
    wAutoCnv: 'wAutoCNV',
    conflictsDocumentation: 'conflicts documentation'
  },
  profileInfo: {
    title: 'Profile Information',
    userProfile: 'User Profile',
    email: 'Email',
    verifyPrompt:
      'Please verify your email to use all features of the site and persist the account.',
    orcidEmailNeedsUpdate:
      'OrcID did not give us access to your email so we placed a temporary one that you will need to update and verify.',
    updateEmail: 'Update Email',
    verifyEmail: 'Verify Email',
    updateEmailSubtitle: 'Update your email address and request verification.',
    updateEmailAndVerify: 'Update Email and Request Verification',
    accountStatus: 'Account Status',
    verifiedEmail: 'verified email',
    isSuperuser: 'is superuser',
    activeUser: 'active user',
    signInOptions: 'Sign-In Options',
    orcidConnected: 'Your OrcID has been connected successfully.',
    orcidNotConnected: 'No OrcID connected yet. Click here to connect your OrcID.',
    lsriConnected: 'Your LifeScience RI Account has been connected successfully.',
    lsriNotConnected: 'LifeScience RI not connected yet. Click here to connect.'
  },
  profileBookmarks: {
    title: 'Your bookmarks',
    empty: 'You have no bookmarks yet.'
  },
  profileCase: {
    selectDiseases: 'Select one or more diseases',
    selectHpo: 'Select one or more HPO terms',
    errorLoading: 'Error loading data.',
    initialState: 'Initial State'
  },
  profileOrgs: {
    title: 'ClinVar Organisations',
    registerSubtitle: 'Register ClinVar API Keys Here',
    label: 'Label',
    token: 'Token',
    tokenKeepHint: 'Leave empty to keep untouched',
    actions: 'Actions',
    create: 'Create',
    edit: 'Edit',
    reallyDelete: 'Really delete? This action cannot be reverted!',
    yesDelete: 'Yes, Delete',
    noCancel: 'No, Cancel'
  },
  profileSeqvarAcmg: {
    title: 'ACMG Sequence Variant Interpretation',
    noRatings: 'No ACMG ratings available.',
    variantName: 'Variant Name',
    activeCriteria: 'Active Criteria'
  },
  profileTestEmail: {
    title: 'Send test Email',
    emailRecipient: 'Email Recipient',
    send: 'Send Test Email'
  },
  profileStrucvarAcmg: {
    title: 'ACMG Structure Variant Interpretation',
    comingSoon: 'ACMG Structure Variant Interpretations coming soon.'
  },
  profileSubmissionActivity: {
    title: 'ClinVar Submission Activity',
    subtitle: 'Your ClinVar Submission Activity',
    intro:
      'Below, you can view all of your submission activity. You can create new activity from the sequence and structural variant details pages.'
  },
  acmgDocs: {
    title: 'ACMG Rating Criteria',
    strucvarTitle: 'ACMG Rating Criteria for Structure Variants',
    pathogenicCriteria: 'Pathogenic Criteria',
    benignCriteria: 'Benign Criteria',
    copyNumberLoss: 'Copy-number loss',
    copyNumberGain: 'Copy-number gain',
    description: 'Description',
    hint: 'Hint',
    defaultScore: 'Default Score',
    minScore: 'Min Score',
    maxScore: 'Max Score',
    conflictingEvidence: 'Conflicting Evidence'
  },
  geneDetail: {
    gene: 'Gene',
    overview: 'Overview',
    pathogenicity: 'Pathogenicity',
    conditions: 'Conditions',
    expression: 'Expression',
    clinvar: 'ClinVar',
    literature: 'Literature'
  },
  profileView: {
    subheaderProfile: 'PROFILE',
    subheaderClinvar: 'CLINVAR SUBMISSIONS',
    subheaderAdmin: 'ADMIN OPTIONS',
    overview: 'Overview',
    bookmarks: 'Bookmarks',
    caseArchive: 'Case archive',
    acmgSeqvar: 'ACMG Sequence Variant',
    acmgStrucvar: 'ACMG Structure Variant',
    orgsKeys: 'Orgs / Keys',
    submissionActivity: 'Submission Activity',
    testEmail: 'Test Email',
    notLoggedIn: 'You are not logged in'
  },
  caseArchiveCard: {
    summary: {
      variants: '{count} variants',
      followed: '{count} followed',
      unreadAlerts: '{count} unread alerts',
      lastRun: 'last run: {date} ({changed} changed)'
    },
    importBookmarks: 'Import bookmarks',
    reanalyzeCase: 'Re-analyse case',
    dataVersions: 'Data versions',
    hgvs: {
      label: 'Variant by HGVS (transcript:c., p. optional)',
      build: 'Assembly',
      gene: 'Gene (optional)',
      follow: 'Follow'
    },
    alerts: {
      title: 'Classification changes',
      markRead: 'Mark as read'
    },
    table: {
      label: 'Label',
      latestAcmg: 'Latest ACMG',
      lastAnalysed: 'Last analysed',
      followed: 'Followed'
    },
    history: {
      title: 'ACMG history',
      conflicting: 'conflicting',
      empty: 'No classification history yet.'
    },
    emptyState:
      'No variants followed yet. Use "Import bookmarks" to add the variants you bookmarked, or follow a variant from its detail page.',
    loading: 'Loading case archive…',
    importDialog: {
      body: 'Import all bookmarked sequence variants of this user into the case archive. Existing followed variants are never duplicated; with "overwrite", variants already followed but currently unfollowed are re-enabled.',
      import: 'Import',
      importOverwrite: 'Import + overwrite'
    },
    dataVersionsDialog: {
      title: 'Reference data versions',
      source: 'Source',
      version: 'Version',
      firstSeen: 'First seen',
      empty: 'No data versions recorded yet.'
    },
    error: {
      unknown: 'Unknown error',
      noCaseInfo: 'No case information available.'
    }
  },
  seqvarDetails: {
    jumpIgv: 'Jump in Local IGV',
    noGene: 'No Gene',
    variant: 'Variant',
    variantDetails: 'Variant Details',
    invalidSeqvar: 'Invalid sequence variant description "{desc}": {err}',
    invalidOrig: 'Invalid original input "{orig}".',
    igvError: 'Could not connect to IGV. Please make sure IGV is running and try again.',
    consequences: 'Consequences',
    scores: 'Scores',
    frequencies: 'Frequencies',
    tools: 'Tools',
    beaconNetwork: 'Beacon Network',
    variantValidator: 'VariantValidator'
  },
  strucvarDetails: {
    list: 'List',
    genomeBrowser: 'Genome Browser',
    invalidStrucvar: 'Invalid structural variant description "{desc}": {err}'
  },
  header: {
    caseInfo: 'Case Info',
    themeToggle: 'Toggle between dark and light theme.'
  },
  footer: {
    developedBy: 'Developed by BIH CUBI. For support and feedback, please contact',
    nameAndVersion: 'neuropediaLAB-REEV Explains and Evaluates Variants',
    termsOfUse: 'Terms of use',
    privacyPolicy: 'Privacy policy'
  },
  terms: {
    title: 'Terms of Use',
    intendedUseTitle: 'Intended Use',
    intendedUseText: 'neuropediaLAB-REEV is for research use only software',
    disclaimerTitle: 'Disclaimer',
    disclaimerBody:
      'The information on this website is not intended for direct diagnostic use or medical decision-making without review by a genetics professional. Individuals should not change their health behavior solely on the basis of information contained on this website. Charité/BIH do not independently verify the submitted information. If you have questions about the information contained on this website, please see a health care professional.',
    liabilityTitle: 'Exclusion of Liability',
    liabilityBody:
      'The software is provided "as is," without warranty of any kind, express or implied, including but not limited to the warranties of merchantability, fitness for a particular purpose, and noninfringement. In no event shall the authors or copyright holders be liable for any claim, damages, or other liability, whether in an action of contract, tort, or otherwise, arising from, out of, or in connection with the software or the use or other dealings in the software.',
    cookieTitle: 'Cookie Policy',
    cookieBody1:
      'We use cookies to store information about your current session on your computer only after you login. We do not use cookies to track your usage of the website or to collect any personal information about you. We do not share this information with any third parties.',
    cookieBody2:
      'Without logging in, certain functionality can only be provided by using your local browser storage, such as storing case information.',
    usageTitle: 'Collected Usage Information',
    usageBody:
      'We collect information about your usage of the website, including the pages you visit, the time and date of your visit, the time spent on those pages and other statistics. We use this information to improve the website and to better understand how people use it. We do not share this information with any third parties.',
    postedContentTitle: 'Posted Content License',
    postedContentText:
      'Most information that you enter into neuropediaLAB-REEV is private and will not be shared to any third party.',
    publicText:
      'However, some information is public, such as "public comments". Such publically accessible information is governed by the following terms.',
    ccIntro: 'All publicly accessible user contributions are licensed under',
    ccLicense: 'Creative Commons Attribution-ShareAlike 4.0 license'
  },
  contact: {
    title: 'Contact Us',
    intro:
      "We'd love to hear from you! Feel free to reach out to us through any of the following channels:",
    github: 'GitHub',
    email: 'Email'
  },
  privacy: {
    title: 'Privacy Policy',
    see: 'See',
    bihPolicy: 'privacy policy of the Berlin Institute of Health'
  },
  about: {
    title: 'About neuropediaLAB-REEV',
    intro:
      'neuropediaLAB-REEV (REEV Explains and Evaluates Variants) is a web-based tool designed to assist clinicians and researchers in the field of rare disease genetics. This tool empowers users by providing comprehensive and aggregated information on genomic variants.',
    tools:
      'Whether you are a medical professional seeking insights into genetic variations or a researcher investigating rare diseases, neuropediaLAB-REEV is here to streamline your workflow. Our platform combines cutting-edge technology with user-friendly interfaces to ensure that you have the resources you need to make informed decisions.',
    seqvarSubtitle: 'Sequence Variants in neuropediaLAB-REEV',
    seqvarText:
      "neuropediaLAB-REEV's documentation on ACMG Sequence Variant Criteria provides a comprehensive guide for the automated classification of sequence variants. This process emphasizes transparency for users, ensuring they receive detailed reports of evidence supporting or contradicting each criterion. It is meticulously designed to inform users why certain criteria are applied or omitted in specific cases, such as when one criterion may invalidate others due to the nature of the variant (e.g., BA1 disabling all other benign criteria). In addition, the ACMG Sequence Variant Details section elaborates on the implementation of these classification criteria.",
    seqvarSources:
      'A variety of sources are used in the classification of sequence variants. These sources form the foundation of the classification process, aiding in the accurate and comprehensive evaluation of sequence variants.',
    cnvSubtitle: 'Copy Number Variants in neuropediaLAB-REEV',
    cnvText:
      "The ACMG CNV Criteria section in neuropediaLAB-REEV's documentation outlines the implementation of criteria for CNVs (Copy Number Variants), based on guidelines from Riggs et al. (2020). These criteria are critical for understanding and classifying CNVs in the context of genetic analysis and rare disease research.",
    cnvOutro:
      'Overall, neuropediaLAB-REEV takes a meticulous and transparent approach to both sequence and CNV variants. The platform uses comprehensive data sources and adheres to established criteria, keeping it a valuable tool for researchers and clinicians in rare disease genetics.',
    docsIntro: 'For more detailed information, please visit our',
    docs: 'documentation',
    acknowledgements: 'Acknowledgements:'
  },
  home: {
    tagline: 'neuropediaLAB-REEV evaluates and explains variants.',
    intro:
      'neuropediaLAB-REEV is a tool to help you interpret genomic variants. You can enter your query for genes, small, and structural variants into the search bar below. If you are new to neuropediaLAB-REEV, consider looking at our',
    quickstart: 'quickstart instructions',
    orOur: 'or our',
    tutorial: 'tutorial',
    noCookies:
      '. This website uses no cookies beyond session cookies for logged in users. neuropediaLAB-REEV is free to use for all users (see',
    termsOfUse: 'terms of use',
    github: '). The software itself is open source and can be found at',
    githubLabel: 'GitHub',
    queryTitle: 'Enter variant/gene to query for',
    examplesTitle: 'Need some inspiration?',
    examples: {
      genes: 'Genes',
      genesText: 'Search by HGNC symbol or NCBI / ENSEMBL / HGNC ID',
      sequenceVariants: 'Sequence Variants',
      sequenceVariantsText: 'Provide variants in HGVS notation, gnomAD, or SPDI-style',
      structuralVariants: 'Structural Variants',
      structuralVariantsText: 'You can provide variants in the formats below',
      hintHgvsTranscriptSnv: 'HGVS transcript SNV',
      hintHgvsTranscriptDeletion: 'HGVS transcript deletion',
      hintHgvsGenomicSnv: 'HGVS genomic SNV',
      hintGnomadStyleVariant: 'gnomAD style variant',
      hintCanonicalSpdi: 'Canonical SPDI',
      hintSplicingVariantSpdi: 'splicing variant in SPDI notation',
      hintFrameshiftVariantHgvs: 'frameshift variant in HGVS notation',
      hintXChromosomalSnvGnomad: 'X-chromosomal SNV in gnomAD notation',
      hintInFrameInsertionHgvs: 'in-frame insertion in HGVS notation',
      hintMitochondrialSnvSpdi: 'mitochondrial SNV in SPDI notation',
      hintMitochondrialInsertionGnomad: 'mitochondrial insertion in gnomAD notation',
      hintDeletionChr17: 'Deletion on chr17',
      hintDuplicationChrX: 'Duplication on chrX',
      hintIscnNotation: 'ISCN notation',
      hintShorterIscn: 'Shorter ISCN'
    }
  },
  loginView: {
    tagline: 'REEV Explains and Evaluates Variants',
    agree: 'By logging in, you agree to our',
    termsOfUse: 'terms of use',
    loginWith: 'Login with...',
    lifescience: 'LifeSciene Research Infrastructure',
    lifescienceText:
      'Members of European Union Academia can login with their organizational account...',
    orcid: 'OrcID',
    orcidText: 'Sign in with your OrcID account...',
    loginWithGeneric: 'Login With {provider}',
    back: 'Back',
    account: 'Account',
    emailPlaceholder: 'Email address',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    localAccountOnly:
      'We only create local accounts for in special cases. Most likely, you will need to login using OrcID above.',
    logIn: 'Log In',
    redirecting: 'Redirecting to external provider....',
    loginSuccess: 'Login successful, redirecting....',
    loginFailed: 'Login failed, please try again.'
  },
  notFound: {
    title: '404 - Page Not Found',
    text: 'Oops! The page you are looking for does not exist.',
    goHome: 'Go back to the home page'
  },
  verifyEmail: {
    waiting: 'Waiting for page load...'
  },
  queryView: {
    backHome: 'Back to home',
    resultsTitle: 'Gene Search Results',
    foundMultiple: 'Found more than one gene for',
    noResults: 'No results for query "{q}". Do you have a typo in your HGVS description?',
    invalidPos: 'Invalid position in "{q}": {err}',
    queryFailed: 'Query for "{q}" failed: {err}'
  },
  acmgSeqvarDefs: {
    PVS1: {
      hint: 'Very strong evidence of pathogenicity',
      description:
        'Null variant (nonsense, frameshift, canonical ±1 or 2 splice sites, initiation codon, single or multi-exon deletion) in a gene where LOF is a known mechanism of disease. Caution! PVS1 confronts with PM4 and PP3! Use as strong if not subject to NMD but >10% of the protein are affected.'
    },
    PS1: {
      hint: 'same amino acid change',
      description:
        'Same amino acid change as a previously established pathogenic variant regardless of nucleotide change. CAVE not applicable for same nucleotide change, for same nucleotide change use PS4.'
    },
    PS2: {
      hint: 'de novo (both maternity and paternity confirmed)',
      description:
        'De novo (both maternity and paternity confirmed) in a patient with the disease and no family history.'
    },
    PS3: {
      hint: 'well-established in vitro or in vivo functional studies',
      description:
        'Well-established in vitro or in vivo functional studies supportive of a damaging effect on the gene or gene product.'
    },
    PS4: {
      hint: 'prevalence in disease controls',
      description:
        'The prevalence of the variant in affected individuals is significantly increased compared with the prevalence in controls.'
    },
    PM1: {
      hint: 'variant in hotspot (missense)',
      description:
        'Located in a mutational hot spot and/or critical and well-established functional domain (e.g., active site of an enzyme) without benign variation.'
    },
    PM2: {
      hint: 'absent from controls (or at extremely low frequency if recessive)',
      description:
        'Absent from controls (or at extremely low frequency if recessive) in Exome Sequencing Project, 1000 Genomes Project, or Exome Aggregation Consortium. New recommendation: use on supporting only.'
    },
    PM3: {
      hint: 'AR: trans with known pathogenic',
      description: 'For recessive disorders, detected in trans with a pathogenic variant.'
    },
    PM4: {
      hint: 'protein length change',
      description:
        'Protein length changes as a result of in-frame deletions/insertions in a nonrepeat region or stop-loss variants. Do not use in combination with PVS1 or PP3.'
    },
    PM5: {
      hint: 'literature: AA exchange same pos',
      description:
        'Novel missense change at an amino acid residue where a different missense change determined to be pathogenic has been seen before.'
    },
    PM6: {
      hint: 'assumed de novo',
      description: 'Assumed de novo, but without confirmation of paternity and maternity.'
    },
    PP1: {
      hint: 'cosegregates in family',
      description:
        'Cosegregation with disease in multiple affected family members in a gene definitively known to cause the disease.'
    },
    PP2: {
      hint: 'few missense in gene',
      description:
        'Missense variant in a gene that has a low rate of benign missense variation and in which missense variants are a common mechanism of disease.'
    },
    PP3: {
      hint: 'predicted pathogenic',
      description:
        'Multiple lines of computational evidence support a deleterious effect on the gene or gene product (conservation, evolutionary, splicing impact, etc.). Do not use in combination with PVS1 or PM4.'
    },
    PP4: {
      hint: 'phenotype/pedigree match gene',
      description:
        "Patient's phenotype or family history is highly specific for a disease with a single genetic etiology."
    },
    BA1: {
      hint: 'AF > 5% in ExAC, 1000G, or ESP',
      description:
        'Allele frequency is >5% in Exome Sequencing Project, 1000 Genomes Project, or Exome Aggregation Consortium'
    },
    BS1: {
      hint: 'disease: allele freq. too high',
      description: 'Allele frequency is greater than expected for disorder'
    },
    BS2: {
      hint: 'observed in healthy individual',
      description:
        'Observed in a healthy adult individual for a recessive (homozygous), dominant (heterozygous), or X-linked (hemizygous) disorder, with full penetrance expected at an early age'
    },
    BS3: {
      hint: 'functional studies: benign',
      description:
        'Well-established in vitro or in vivo functional studies show no damaging effect on protein function or splicing'
    },
    BS4: {
      hint: 'lack of segregation',
      description: 'Lack of segregation in affected members of a family'
    },
    BP1: {
      hint: 'missense in gene with truncating',
      description:
        'Missense variant in a gene for which primarily truncating variants are known to cause disease'
    },
    BP2: {
      hint: 'other variant is causative',
      description:
        'Observed in trans with a pathogenic variant for a fully penetrant dominant gene/disorder or observed in cis with a pathogenic variant in any inheritance pattern'
    },
    BP3: {
      hint: 'in-frame indel',
      description: 'In-frame deletions/insertions in a repetitive region without a known function'
    },
    BP4: {
      hint: 'prediction: benign',
      description:
        'Multiple lines of computational evidence suggest no impact on gene or gene product (conservation, evolutionary,splicing impact, etc.)'
    },
    BP5: {
      hint: 'different gene in other case',
      description: 'Variant found in a case with an alternate molecular basis for disease'
    },
    BP7: {
      hint: 'silent, no splicing/conservation',
      description:
        'A synonymous (silent) variant for which splicing prediction algorithms predict no impact to the splice consensus sequence nor the creation of a new splice site AND the nucleotide is not highly conserved'
    }
  },
  acmgCnvDefs: {
    L1A: {
      hint: 'Copy number loss content',
      description: 'Contains protein-coding or other known functionally important elements.'
    },
    L1B: {
      hint: '',
      description: 'Does NOT contain protein-coding or any known functionally important elements.'
    },
    L2A: {
      hint: 'Overlap with ESTABLISHED HI genes or genomic regions and consideration of reason for referral',
      description: 'Complete overlap of an established HI gene or genomic region.'
    },
    L2B: {
      hint: 'Continue evaluation',
      description:
        'Partial overlap of an established HI genomic region • The observed CNV does NOT contain the known causative gene or critical region for this established HI genomic region OR • Unclear if known causative gene or critical region is affected OR • No specific causative gene or critical region has been established for this HI genomic region.'
    },
    'L2C-1': {
      hint: 'range: 0.45 - 1.0',
      description:
        "Partial overlap with the 5' end of an established HI gene (3' end of the gene not involved) and coding sequence is involved."
    },
    'L2C-2': {
      hint: 'range: 0.45 - 1.0',
      description:
        "Partial overlap with the 5' end of an established HI gene (3' end of the gene not involved) and only the 5' UTR is involved."
    },
    'L2D-1': {
      hint: 'Continue evaluation',
      description:
        "Partial overlap with the 3' end of an established HI gene (5' end of the gene not involved) and only 3' untransalted region is involved."
    },
    'L2D-2': {
      hint: 'range: 0.45 - 0.9',
      description:
        "Partial overlap with the 3' end of an established HI gene (5' end of the gene not involved) and only the last exon is involved. Other established pathogenic variants have been reported in this exon."
    },
    'L2D-3': {
      hint: 'range: 0.3 - 0.45',
      description:
        "Partial overlap with the 3' end of an established HI gene (5' end of the gene not involved) and only the last exon is involved. No other established pathogenic variants have been reported in this exon."
    },
    'L2D-4': {
      hint: 'range: 0.45 - 1.0',
      description:
        "Partial overlap with the 3' end of an established HI gene (5' end of the gene not involved) and it includes other exons in addition to the last exon. Nonsense-mediated decay is expected to occur."
    },
    L2E: {
      hint: '',
      description:
        'Both breakpoints are within the same gene (intragenic CNV; gene-level sequence variant). See ClinGen SVI working group PVS1 specifications • PVS1 = 0.90 (Range: 0.45 to 0.90) • PVS1_Strong = 0.45 (Range: 0.30 to 0.90) • PVS1_Moderate or PM4 (in-frame indels) = 0.30 (Range: 0.15 to 0.45) • PVS1_Supporting = 0.15 (Range: 0 to 0.30) • N/A = No points, but continue evaluation.'
    },
    L2F: {
      hint: 'Overlap with ESTABLISHED benign genes or genomic regions',
      description: 'Completely contained within an established benign CNV region.'
    },
    L2G: {
      hint: 'Continue evaluation',
      description: 'Overlaps an established benign CNV, but includes additional genomic material.'
    },
    L2H: {
      hint: 'Haploinsufficiency predictors',
      description: 'Two or more HI predictors suggest that AT LEAST ONE gene in the interval is HI.'
    },
    L3A: {
      hint: 'Number of protein-coding RefSeq genes wholly or partially included in the copy-number loss',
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
      hint: '',
      description:
        'Reported proband (from literature, public databases, or internal lab data) has either: • A complete deletion of or a LOF variant within gene encompassed by the observed copy-number loss OR • An overlapping copy-number loss similar in genomic content to the observed copynumber loss AND the reported phenotype is highly specific and relatively unique to the gene or genomic region,'
    },
    L4B: {
      hint: '',
      description:
        'Reported proband (from literature, public databases, or internal lab data) has either: • A complete deletion of or a LOF variant within gene encompassed by the observed copy-number loss OR • An overlapping copy-number loss similar in genomic content to the observed copynumber loss AND the reported phenotype is consistent with the gene/genomic region, is highly specific, but not necessarily unique to the gene/genomic region.'
    },
    L4C: {
      hint: '',
      description:
        'Reported proband (from literature, public databases, or internal lab data) has either: • A complete deletion of or a LOF variant within gene encompassed by the observed copy-number loss OR • An overlapping copy-number loss similar in genomic content to the observed copynumber loss AND the reported phenotype is consistent with the gene/genomic region, but not highly specific and/or with high genetic heterogeneity.'
    },
    L4D: {
      hint: 'Individual case evidence — inconsistent phenotype (range: 0 to -0.3)',
      description:
        'Reported proband (from literature, public databases, or internal lab data) has either: • A complete deletion of or a LOF variant within gene encompassed by the observed copy-number loss OR • An overlapping copy-number loss similar in genomic content to the observed copynumber loss AND the reported phenotype is NOT consistent with what is expected for the gene/ genomic region or not consistent in general.'
    },
    L4E: {
      hint: 'Individual case evidence — unknown inheritance (range: 0 to 0.15)',
      description:
        'Reported proband has a highly specific phenotype consistent with the gene/genomic region, but the inheritance of the variant is unknown.'
    },
    L4F: {
      hint: 'Individual case evidence — segregation among similarly affected family members',
      description: '3-4 observed segregations.'
    },
    L4G: {
      hint: '',
      description: '5-6 observed segregations.'
    },
    L4H: {
      hint: '',
      description: '7+ observed segregations.'
    },
    L4I: {
      hint: '',
      description:
        "Variant is NOT found in another individual in the proband's family AFFECTED with a consistent, specific, well-defined phenotype (no known phenocopies)."
    },
    L4J: {
      hint: '',
      description:
        "Variant IS found in another individual in the proband's family UNAFFECTED with the specific, well-defined phenotype observed in the proband."
    },
    L4K: {
      hint: '',
      description:
        "Variant IS found in another individual in the proband's family UNAFFECTED with the nonspecific phenotype observed in the proband"
    },
    L4L: {
      hint: 'Case-control and population evidence. 0.45 per study (range: 0 to 0.45 per study)',
      description:
        'Statistically significant increase amongst observations in cases (with a consistent, specific, well-defined phenotype) compared with controls.'
    },
    L4M: {
      hint: '0.30 per study (range: 0 to 0.30 per study',
      description:
        'Statistically significant increase amongst observations in cases (without a consistent, nonspecific phenotype OR unknown phenotype) compared with controls.'
    },
    L4N: {
      hint: '-0.90 (per study) (range: 0 to -0.90 per study',
      description:
        'No statistically significant difference between observations in cases and controls.'
    },
    L4O: {
      hint: '(range: 0 to -1)',
      description: 'Overlap with common population variation.'
    },
    L5A: {
      hint: '',
      description: 'Use appropriate category from de novo scoring section in section 4.'
    },
    L5B: {
      hint: '',
      description:
        'Patient with specific, well-defined phenotype and no family history. CNV is inherited from an apparently unaffected parent.'
    },
    L5C: {
      hint: '',
      description:
        'Patient with nonspecific phenotype and no family history. CNV is inherited from an apparently unaffected parent.'
    },
    L5D: {
      hint: '',
      description: "CNV segregates with a consistent phenotype observed in the patient's family."
    },
    L5E: {
      hint: '',
      description: 'Use appropriate category from nonsegregation section in section 4.'
    },
    L5F: {
      hint: '',
      description: 'Inheritance information is unavailable or uninformative.'
    },
    L5G: {
      hint: '(range: 0 to 0.15)',
      description:
        'Inheritance information is unavailable or uninformative. The patient phenotype is nonspecific, but is consistent with what has been described in similar cases.'
    },
    L5H: {
      hint: '(range: 0 to 0.30)',
      description:
        'Inheritance information is unavailable or uninformative. The patient phenotype is highly specific and consistent with what has been described in similar cases.'
    },
    G1A: {
      hint: '',
      description: 'Contains protein-coding or other known functionally important elements.'
    },
    G1B: {
      hint: '',
      description: 'Does NOT contain protein-coding or any known functionally important elements.'
    },
    G2A: {
      hint: '',
      description:
        'Complete overlap; the TS gene or minimal critical region is fully contained within the observed copy-number gain.'
    },
    G2B: {
      hint: '',
      description:
        'Partial overlap of an established TS region • The observed CNV does NOT contain the known causative gene or critical region for this established TS genomic region OR • Unclear if the known causative gene or critical region is affected OR • No specific causative gene or critical region has been established for this TS genomic region.'
    },
    G2C: {
      hint: '',
      description: 'Identical in gene content to the established benign copy-number gain.'
    },
    G2D: {
      hint: '',
      description:
        'Smaller than established benign copy-number gain, breakpoint(s) does not interrupt protein-coding genes.'
    },
    G2E: {
      hint: 'Continue evaluation',
      description:
        'Smaller than established benign copy-number gain, breakpoint(s) potentially interrupts protein-coding gene.'
    },
    G2F: {
      hint: '(range: 0 to -1)',
      description:
        'Larger than known benign copy-number gain, does not include additional proteincoding genes.'
    },
    G2G: {
      hint: 'Continue evaluation',
      description: 'Overlaps a benign copy-number gain but includes additional genomic material.'
    },
    G2H: {
      hint: '',
      description: 'HI gene fully contained within observed copy-number gain.'
    },
    G2I: {
      hint: '',
      description:
        'Both breakpoints are within the same gene (gene-level sequence variant, possibly resulting in loss of function [LOF]). See ClinGen SVI working group PVS1 specifications • PVS1 = 0.90 (Range: 0.45 to 0.90) • PVS1_Strong = 0.45 (Range: 0.30 to 0.90) • N/A = 0 (Continue evaluation).'
    },
    G2J: {
      hint: 'Continue evaluation',
      description:
        "One breakpoint is within an established HI gene, patient's phenotype is either inconsistent with what is expected for LOF of that gene OR unknown"
    },
    G2K: {
      hint: '',
      description:
        "One breakpoint is within an established HI gene, patient's phenotype is highly specific and consistent with what is expected for LOF of that gene."
    },
    G2L: {
      hint: 'Breakpoints within other gene(s). Continue evaluation',
      description:
        'One or both breakpoints are within gene(s) of no established clinical significance.'
    },
    G3A: {
      hint: '',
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
      hint: '',
      description:
        'Reported proband (from literature, public databases, or internal lab data) has either: • complete duplication of one or more genes within the observed copy-number gain OR • an overlapping copy-number gain similar in genomic content to the observed copy-number gain AND the reported phenotype is highly specific and relatively unique to the gene or genomic region.'
    },
    G4B: {
      hint: '',
      description:
        'Reported proband (from literature, public databases, or internal lab data) has either: • complete duplication of one or more genes within the observed copy-number gain OR • an overlapping copy-number gain similar in genomic content to the observed copy-number gain AND the reported phenotype is consistent with the gene/genomic region, is highly specific, but is not necessarily unique to the gene/genomic region.'
    },
    G4C: {
      hint: '',
      description:
        'Reported proband (from literature, public databases, or internal lab data) has either: • complete duplication of one or more genes within the observed copy-number gain OR • an overlapping copy-number gain similar in genomic content to the observed copy-number gain AND the reported phenotype is consistent with the gene/genomic region, but not highly specific and/or with high genetic heterogeneity.'
    },
    G4D: {
      hint: '',
      description:
        'Reported proband (from literature, public databases, or internal lab data) has either: • complete duplication of one or more genes within the observed copy-number gain OR • an overlapping copy-number gain similar in genomic content to the observed copy-number gain AND the reported phenotype is NOT consistent with the gene/genomic region or not consistent in general.'
    },
    G4E: {
      hint: '',
      description:
        'Reported proband has a highly specific phenotype consistent with the gene/genomic region, but the inheritance of the variant is unknown.'
    },
    G4F: {
      hint: '',
      description: '3-4 observed segregations.'
    },
    G4G: {
      hint: '',
      description: '5-6 observed segregations.'
    },
    G4H: {
      hint: '',
      description: '7+ observed segregations.'
    },
    G4I: {
      hint: '',
      description:
        "Variant is NOT found in another individual in the proband's family AFFECTED with a consistent, specific, well-defined phenotype (no known phenocopies)."
    },
    G4J: {
      hint: '',
      description:
        "Variant IS found in another individual in the proband's family UNAFFECTED with the specific, well-defined phenotype observed in the proband."
    },
    G4K: {
      hint: '',
      description:
        "Variant IS found in another individual in the proband's family UNAFFECTED with the nonspecific phenotype observed in the proband."
    },
    G4L: {
      hint: '',
      description:
        'Statistically significant increase among observations in cases (with a consistent, specific, well-defined phenotype) compared with controls.'
    },
    G4M: {
      hint: '',
      description:
        'Statistically significant increase among observations in cases (with a consistent, nonspecific phenotype or unknown phenotype) compared with controls.'
    },
    G4N: {
      hint: '',
      description:
        'No statistically significant difference between observations in cases and controls.'
    },
    G4O: {
      hint: '',
      description: 'Overlap with common population variation.'
    },
    G5A: {
      hint: '',
      description: 'Use appropriate category from de novo scoring section in section 4.'
    },
    G5B: {
      hint: '',
      description:
        'Patient with a specific, well-defined phenotype and no family history. Copy-number gain is inherited from an apparently unaffected parent.'
    },
    G5C: {
      hint: '',
      description:
        'Patient with nonspecific phenotype and no family history. Copy-number gain is inherited from an apparently unaffected parent.'
    },
    G5D: {
      hint: '',
      description: "CNV segregates with consistent phenotype observed in the patient's family."
    },
    G5E: {
      hint: '',
      description: 'Use appropriate category from nonsegregation section in section 4.'
    },
    G5F: {
      hint: '',
      description: 'Inheritance information is unavailable or uninformative.'
    },
    G5G: {
      hint: '',
      description:
        'Inheritance information is unavailable or uninformative. The patient phenotype is nonspecific, but is consistent with what has been described in similar cases.'
    },
    G5H: {
      hint: '',
      description:
        '. Inheritance information is unavailable or uninformative. The patient phenotype is highly specific and consistent with what has been described in similar cases.'
    }
  }
}

export default en
