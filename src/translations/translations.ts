export type Language = 'en' | 'am' | 'gez';

export interface Translations {
  // Brand
  brandName: string;
  brandSubbadge: string;
  brandTagline: string;

  // Header Nav
  navAbout: string;
  navPractice: string;
  navScores: string;
  navInstitutions: string;
  navAi: string;
  btnLogin: string;
  btnSignUp: string;
  btnLogout: string;
  btnApplicantsHome: string;

  // Theme & Language Controls
  toggleDarkMode: string;
  toggleLightMode: string;
  langSelectLabel: string;

  // Hero
  heroEyebrowBadge: string;
  heroEyebrowText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroBtnPractice: string;
  heroBtnBuyTest: string;
  heroTrust1: string;
  heroTrust2: string;
  heroTrust3: string;

  // Hero Test Simulation Card
  simCardTitle: string;
  simCardSub: string;
  simCardLive: string;
  simTabSample: string;
  simTabFormat: string;
  simPromptLabel: string;
  simSpeakerAmharic: string;
  simHearAudio: string;
  simOpt1: string;
  simOpt2: string;
  simOpt3: string;
  simAdaptiveDifficulty: string;
  simLevelVal: string;
  simDuration: string;
  simScale: string;
  simTurnaround: string;
  simDurationVal: string;
  simScaleVal: string;
  simTurnaroundVal: string;
  simSetup1: string;
  simSetup2: string;
  simSetup3: string;
  simBtnTryAi: string;
  simFooterCertified: string;
  simBtnTryFull: string;

  // Features (3 Pillars)
  featEyebrow: string;
  featTitle: string;
  featSubtitle: string;
  featConvenientTitle: string;
  featConvenientDesc: string;
  featConvenient1: string;
  featConvenient2: string;
  featConvenient3: string;
  featFastTitle: string;
  featFastDesc: string;
  featFast1: string;
  featFast2: string;
  featFast3: string;
  featAffordableTitle: string;
  featAffordableDesc: string;
  featAffordable1: string;
  featAffordable2: string;
  featAffordable3: string;

  // Practice Section
  practiceEyebrow: string;
  practiceTitle: string;
  practiceSubtitle: string;
  practiceQuestion: string;
  practiceOf: string;
  practiceAdaptiveMode: string;
  practiceCheckAnswer: string;
  practiceNextQuestion: string;
  practiceRestart: string;
  practiceTakeFull: string;
  practiceCorrectBadge: string;
  practiceKeepTryingBadge: string;

  // Scores Section
  scoresEyebrow: string;
  scoresTitle: string;
  scoresSubtitle: string;
  subscoresHeading: string;
  subscoreLitName: string;
  subscoreLitAm: string;
  subscoreLitDesc: string;
  subscoreCompName: string;
  subscoreCompAm: string;
  subscoreCompDesc: string;
  subscoreConvName: string;
  subscoreConvAm: string;
  subscoreConvDesc: string;
  subscoreProdName: string;
  subscoreProdAm: string;
  subscoreProdDesc: string;
  certVerifiedBadge: string;
  certIssuedTo: string;
  certCandidateName: string;
  certDate: string;
  certOverallTier: string;
  certOverallDesc: string;
  certSecurity: string;

  // Institutions Section
  instEyebrow: string;
  instTitle: string;
  instSubtitle: string;
  instCalloutTitle: string;
  instCalloutDesc: string;
  instCalloutBtn: string;

  // Social Section
  socialBadge: string;
  socialHeading: string;
  socialSubheading: string;

  // Footer
  footerDesc: string;
  footerTestTakers: string;
  footerSchools: string;
  footerTech: string;
  footerCopy: string;

  // Verification & Score Sharing (Spec Sections 1.2, 6.6, 6.7, 7.2)
  btnVerifyCert: string;
  verifyCertModalTitle: string;
  verifyCertPlaceholder: string;
  verifyCertSubmit: string;
  btnShareScore: string;
  shareScoreModalTitle: string;
  shareRecipientLabel: string;
  shareEmailLabel: string;
  shareSubmitBtn: string;
  shareConsentDisclaimer: string;
  legalDisclaimer: string;
  parentConsentLabel: string;
  scaleBand1: string;
  scaleBand2: string;
  scaleBand3: string;
  scaleBand4: string;

  // Auth Card
  authTitleLogin: string;
  authTitleSignUp: string;
  authSubLogin: string;
  authSubSignUp: string;
  authLabelNickname: string;
  authLabelAge: string;
  authLabelAvatar: string;
  authPlaceholderUser: string;
  authPlaceholderPass: string;
  authBtnLogin: string;
  authBtnSignUp: string;
  authConnecting: string;
  authOr: string;
  authGoogleBtn: string;
  authAlreadyHave: string;
  authDontHave: string;
  authForgot: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandName: 'fidelkids',
    brandSubbadge: 'TEST',
    brandTagline: 'ETHIOPIAN LANGUAGE PROFICIENCY 🇪🇹',

    navAbout: 'About The Test',
    navPractice: 'Practice',
    navScores: 'Scores',
    navInstitutions: 'Institutions',
    navAi: '✨ Amharic AI',
    btnLogin: 'LOG IN',
    btnSignUp: 'SIGN UP',
    btnLogout: 'LOG OUT',
    btnApplicantsHome: 'APPLICANTS HOME',

    toggleDarkMode: 'Switch to Dark Mode',
    toggleLightMode: 'Switch to Light Mode',
    langSelectLabel: 'Language',

    heroEyebrowBadge: 'NEW',
    heroEyebrowText: "2026 GE'EZ & AMHARIC PROFICIENCY STANDARDS",
    heroTitle: 'The convenient, fast, and affordable Ethiopian language test',
    heroSubtitle: "Certify your Amharic and Ge'ez language skills online anytime, anywhere. Finish in under 1 hour and get verified results in 48 hours. Accepted by heritage schools and diaspora communities worldwide.",
    heroBtnPractice: 'PRACTICE FREE',
    heroBtnBuyTest: 'BUY A TEST • $29',
    heroTrust1: 'No travel to test centers',
    heroTrust2: 'Computer-adaptive AI',
    heroTrust3: 'Share scores for free',

    simCardTitle: 'FIDELKIDS CERTIFIED TEST',
    simCardSub: 'Computer-Adaptive Evaluation',
    simCardLive: '🔴 LIVE SIMULATION',
    simTabSample: 'Sample Question',
    simTabFormat: 'Adaptive Format',
    simPromptLabel: 'Native Speaker Audio Prompt:',
    simSpeakerAmharic: 'እንኳን ደህና መጣችሁ!',
    simHearAudio: '🔊 HEAR',
    simOpt1: 'Welcome! (እንኳን ደህና መጣችሁ)',
    simOpt2: 'Good night! (ደህና እደሩ)',
    simOpt3: 'Thank you! (አመሰግናለሁ)',
    simAdaptiveDifficulty: 'Adaptive Difficulty',
    simLevelVal: 'Level 4 • Intermediate Fidel',
    simDuration: 'Duration',
    simScale: 'Score Scale',
    simTurnaround: 'Turnaround',
    simDurationVal: '45 min',
    simScaleVal: '10-160',
    simTurnaroundVal: '48 hrs',
    simSetup1: 'Setup: Quiet room, computer, webcam, microphone',
    simSetup2: 'AI Proctored: Secure computer-monitored integrity',
    simSetup3: 'Comprehensive: Tests reading, listening, writing, and speaking',
    simBtnTryAi: '✨ TRY AMHARIC AI VOICE & TRANSLATION',
    simFooterCertified: '⚡ Results certified by Addis-Aleph AI & Turso DB',
    simBtnTryFull: 'TRY FULL PRACTICE →',

    featEyebrow: 'A BETTER TESTING EXPERIENCE',
    featTitle: 'Designed for modern young learners',
    featSubtitle: 'Traditional exams require long drives, stressful test centers, and weeks of waiting. The FidelKids Ethiopian Language Test brings certified testing right to your home.',
    featConvenientTitle: 'Convenient',
    featConvenientDesc: 'Take the test online from anywhere in the world on your computer or tablet. No need to travel to a physical test center or book appointments weeks ahead.',
    featConvenient1: '✓ Available 24/7, 365 days a year',
    featConvenient2: '✓ Safe and familiar home environment',
    featConvenient3: '✓ Flexible for kids & youth schedules',
    featFastTitle: 'Fast',
    featFastDesc: 'Complete the computer-adaptive test in under 1 hour, and receive your verified certified results within 48 hours.',
    featFast1: '✓ 45-minute adaptive test session',
    featFast2: '✓ Results delivered in 48 hours',
    featFast3: '✓ Official shareable digital certificate',
    featAffordableTitle: 'Affordable',
    featAffordableDesc: 'At just $29 — a fraction of traditional language evaluations. Practice tests are 100% free, and score reports can be sent to unlimited schools at zero extra cost.',
    featAffordable1: '✓ Free unlimited interactive practice',
    featAffordable2: '✓ Send certified scores to unlimited institutions',
    featAffordable3: '✓ Community fee waivers for families in need',

    practiceEyebrow: 'INTERACTIVE TEST WALKTHROUGH',
    practiceTitle: 'Experience the test before you take it',
    practiceSubtitle: "Try real sample questions adapted for Amharic and Ge'ez proficiency. Check your answers instantly and see how our computer-adaptive scoring works.",
    practiceQuestion: 'QUESTION',
    practiceOf: 'OF',
    practiceAdaptiveMode: '⏱️ Adaptive Practice Mode',
    practiceCheckAnswer: 'CHECK ANSWER',
    practiceNextQuestion: 'NEXT QUESTION →',
    practiceRestart: 'RESTART PRACTICE',
    practiceTakeFull: 'TAKE FULL CERTIFIED TEST ($29)',
    practiceCorrectBadge: '🎉 ጎበዝ! (Excellent!)',
    practiceKeepTryingBadge: '⚠️ Keep Trying! (በርታ!)',

    scoresEyebrow: 'COMPREHENSIVE SCORING & CERTIFICATION',
    scoresTitle: 'A complete view of your language proficiency',
    scoresSubtitle: "The FidelKids Ethiopian Language Test reports an overall score on a 10–160 point scale, alongside four integrated subscores measuring real-world Amharic and Ge'ez fluency.",
    subscoresHeading: 'Integrated Subscores',
    subscoreLitName: 'Literacy',
    subscoreLitAm: 'ንባብ እና ጽሕፈት',
    subscoreLitDesc: "The test taker's ability to read Ge'ez script, recognize Fidel letter families, and spell Amharic words accurately.",
    subscoreCompName: 'Comprehension',
    subscoreCompAm: 'መረዳት',
    subscoreCompDesc: "The test taker's ability to understand spoken native Amharic dialogs, stories, and cultural contexts.",
    subscoreConvName: 'Conversation',
    subscoreConvAm: 'ንግግር',
    subscoreConvDesc: "The test taker's ability to listen, interact, and verbally respond in conversational Amharic with proper pronunciation.",
    subscoreProdName: 'Production',
    subscoreProdAm: 'ፈጠራ',
    subscoreProdDesc: "The test taker's ability to construct original sentences, recount cultural events, and describe pictures in Amharic.",
    certVerifiedBadge: '✓ VERIFIED',
    certIssuedTo: 'CERTIFICATE ISSUED TO',
    certCandidateName: 'Nahom Tadesse',
    certDate: 'Test Date: November 2026 • Verified Online',
    certOverallTier: 'Advanced Fidel Scholar',
    certOverallDesc: "Fluent comprehension of Amharic speech, reading of Fidel families 1–7, and Ge'ez counting.",
    certSecurity: '🔒 Turso Cryptographic Verification',

    instEyebrow: 'GLOBAL ACCEPTANCE',
    instTitle: 'Accepted by over 500+ diaspora institutions',
    instSubtitle: 'Whether applying for heritage bilingual badges, diaspora Sunday school placement, or youth leadership awards, FidelKids test scores are recognized globally.',
    instCalloutTitle: 'Are you an Ethiopian heritage school or community center?',
    instCalloutDesc: 'Join our partner network to receive certified score reports directly and access discounted bulk test vouchers for your students.',
    instCalloutBtn: 'PARTNER WITH US',

    socialBadge: '🌍 JOIN OUR GLOBAL DIASPORA COMMUNITY',
    socialHeading: 'Connect with FidelKids Worldwide',
    socialSubheading: 'Join thousands of Ethiopian families, young learners, teachers, and cultural ambassadors sharing Amharic challenges, videos, and certified milestone celebrations!',

    footerDesc: "The world’s first computer-adaptive Ethiopian language proficiency certification for kids and youth. Made by Negus AI with love, culture, and cutting-edge Ethiopian language intelligence.",
    footerTestTakers: 'For Test Takers',
    footerSchools: 'For Heritage Schools',
    footerTech: 'Negus AI & Culture',
    footerCopy: "© 2026 FidelKids International Inc. All rights reserved. Made by Negus AI 👑 for Ethiopian kids learning Amharic & Ge'ez worldwide.",

    authTitleLogin: 'Log in',
    authTitleSignUp: 'Create Kid Profile',
    authSubLogin: 'Enter your parent email or kid nickname',
    authSubSignUp: "Set up your young explorer's language account",
    authLabelNickname: "Kid's Nickname",
    authLabelAge: "Kid's Age",
    authLabelAvatar: 'Choose Mascot Avatar',
    authPlaceholderUser: 'Email or Username',
    authPlaceholderPass: 'Password',
    authBtnLogin: 'LOG IN',
    authBtnSignUp: 'CREATE ACCOUNT (SAVE TO DB)',
    authConnecting: 'CONNECTING TO DB...',
    authOr: 'or',
    authGoogleBtn: 'SIGN IN WITH GOOGLE',
    authAlreadyHave: 'Already have an account?',
    authDontHave: "Don't have an account?",
    authForgot: 'FORGOT?',

    // Verification & Score Sharing (Spec Sections 1.2, 6.6, 6.7, 7.2)
    btnVerifyCert: 'VERIFY CERTIFICATE',
    verifyCertModalTitle: 'Public Certificate Verification',
    verifyCertPlaceholder: 'Enter Certificate ID (e.g. FK-2026-ET-9842)',
    verifyCertSubmit: 'VERIFY RECORD',
    btnShareScore: 'SHARE SCORE',
    shareScoreModalTitle: 'Official Score Sharing & Delivery',
    shareRecipientLabel: 'Select Institution or Recipient Organization',
    shareEmailLabel: 'Recipient Email (Optional)',
    shareSubmitBtn: 'CONFIRM & DELIVER REPORT',
    shareConsentDisclaimer: 'By clicking submit, you authorize FidelKids to share this certified language report with your selected recipient.',
    legalDisclaimer: 'FidelKids is an independent Ethiopian language proficiency testing and heritage learning platform created by Negus AI. It is inspired by modern online assessment methodologies and is not affiliated with, authorized, or endorsed by Duolingo, Inc.',
    parentConsentLabel: 'I confirm I am the parent or legal guardian and consent to the language assessment of this learner profile.',
    scaleBand1: '120–160: Advanced Fluency (CEFR C1/C2)',
    scaleBand2: '90–119: Upper-Intermediate (CEFR B2)',
    scaleBand3: '60–89: Intermediate (CEFR B1)',
    scaleBand4: '10–59: Elementary (CEFR A1/A2)',
  },

  am: {
    brandName: 'ፊደልኪድስ',
    brandSubbadge: 'ፈተና',
    brandTagline: 'የኢትዮጵያ ቋንቋዎች የብቃት ማረጋገጫ 🇪🇹',

    navAbout: 'ስለ ፈተናው',
    navPractice: 'ልምምድ',
    navScores: 'ውጤቶች',
    navInstitutions: 'ተቋማት',
    navAi: '✨ አማርኛ AI',
    btnLogin: 'ግባ',
    btnSignUp: 'ተመዝገብ',
    btnLogout: 'ውጣ',
    btnApplicantsHome: 'ወደ መነሻ ገጽ',

    toggleDarkMode: 'ወደ ጨለማ ገጽታ ቀይር',
    toggleLightMode: 'ወደ ብሩህ ገጽታ ቀይር',
    langSelectLabel: 'ቋንቋ',

    heroEyebrowBadge: 'አዲስ',
    heroEyebrowText: 'የ 2026 የግዕዝ እና የአማርኛ የብቃት ደረጃዎች',
    heroTitle: 'ቀላሉ፣ ፈጣኑ እና ተመጣጣኙ የኢትዮጵያ ቋንቋዎች የብቃት መመዘኛ ፈተና',
    heroSubtitle: 'የአማርኛ እና የግዕዝ ቋንቋ ችሎታዎትን በበይነመረብ በማንኛውም ጊዜና ቦታ ይመዝኑ። በ 45 ደቂቃ ውስጥ ጨርሰው በ 48 ሰዓት የተረጋገጠ ይፋዊ ሰርተፊኬት ያግኙ። በዓለም ዙሪያ በሚገኙ የዲያስፖራ ትምህርት ቤቶች እና ማኅበራት ተቀባይነት ያለው።',
    heroBtnPractice: 'በነጻ ይለማመዱ',
    heroBtnBuyTest: 'ፈተና ይግዙ • $29',
    heroTrust1: 'ወደ መፈተኛ ማዕከል መሄድ ሳያስፈልግ',
    heroTrust2: 'አዳፕቲቭ AI ቴክኖሎጂ',
    heroTrust3: 'ውጤትን በነጻ ለት/ቤቶች ማጋራት',

    simCardTitle: 'የፊደልኪድስ ይፋዊ ፈተና',
    simCardSub: 'ኮምፒውተር-አዳፕቲቭ ምዘና',
    simCardLive: '🔴 የቀጥታ ልምምድ',
    simTabSample: 'የናሙና ጥያቄ',
    simTabFormat: 'የፈተናው አሰራር',
    simPromptLabel: 'የድምጽ ጥያቄ (Addis AI)፦',
    simSpeakerAmharic: 'እንኳን ደህና መጣችሁ!',
    simHearAudio: '🔊 አድምጥ',
    simOpt1: 'እንኳን ደህና መጣችሁ! (Welcome!)',
    simOpt2: 'ደህና እደሩ! (Good night!)',
    simOpt3: 'አመሰግናለሁ! (Thank you!)',
    simAdaptiveDifficulty: 'የፈተናው ደረጃ',
    simLevelVal: 'ደረጃ 4 • መካከለኛ የፊደል አዋቂ',
    simDuration: 'የሚፈጀው ጊዜ',
    simScale: 'የውጤት መስፈርት',
    simTurnaround: 'የውጤት ማሳወቂያ',
    simDurationVal: '45 ደቂቃ',
    simScaleVal: '10-160',
    simTurnaroundVal: '48 ሰዓት',
    simSetup1: 'ዝግጅት፦ ጸጥ ያለ ክፍል፣ ኮምፒውተር፣ ዌብካም፣ ማይክሮፎን',
    simSetup2: 'AI ክትትል፦ አስተማማኝ እና የተጠበቀ የፈተና ጥበቃ',
    simSetup3: 'ሁሉን አቀፍ፦ ንባብ፣ ማዳመጥ፣ ጽሕፈት እና ንግግርን ይለካል',
    simBtnTryAi: '✨ የአማርኛ AI ድምጽና ትርጉም ይሞክሩ',
    simFooterCertified: '⚡ ውጤቱ በ Addis-Aleph AI እና Turso DB የተረጋገጠ ነው',
    simBtnTryFull: 'ሙሉውን ፈተና ይለማመዱ →',

    featEyebrow: 'የተሻለ እና ምቹ የፈተና ተሞክሮ',
    featTitle: 'ለዘመናዊ ወጣት ተማሪዎች በልዩ ሁኔታ የተዘጋጀ',
    featSubtitle: 'የድሮ ፈተናዎች ረጅም መንገድ መጓዝን፣ መጨናነቅን እና ረጅም ሳምንታት መጠበቅን ይጠይቁ ነበር። የፊደልኪድስ የኢትዮጵያ ቋንቋዎች ፈተና የተረጋገጠውን ምዘና በቀጥታ ወደ ቤትዎ ያመጣዋል።',
    featConvenientTitle: 'ምቹ',
    featConvenientDesc: 'በማንኛውም ጊዜና ቦታ ከቤትዎ ሳይወጡ በኮምፒውተር ወይም በታብሌት ፈተናውን ይውሰዱ። ወደ መፈተኛ ማዕከላት መሄድ አይጠበቅብዎትም።',
    featConvenient1: '✓ 24/7 በዓመቱ 365 ቀናት ክፍት',
    featConvenient2: '✓ ደህንነቱ የተጠበቀ የቤት አካባቢ',
    featConvenient3: '✓ ለልጆች እና ለወጣቶች የጊዜ ሰሌዳ የሚመች',
    featFastTitle: 'ፈጣን',
    featFastDesc: 'ፈተናውን በአጭር 45 ደቂቃ ውስጥ ጨርሰው በ 48 ሰዓታት ውስጥ የተረጋገጠ ይፋዊ ሰርተፊኬት ያግኙ።',
    featFast1: '✓ 45 ደቂቃ የሚፈጅ አዳፕቲቭ ፈተና',
    featFast2: '✓ ውጤት በ 48 ሰዓታት ውስጥ',
    featFast3: '✓ የሚጋራ ይፋዊ ዲጂታል ሰርተፊኬት',
    featAffordableTitle: 'ተመጣጣኝ',
    featAffordableDesc: 'በ 29 ዶላር ብቻ — ከሌሎች መደበኛ ፈተናዎች እጅግ ባነሰ ዋጋ። የልምምድ ፈተናዎች ሙሉ በሙሉ ነጻ ሲሆኑ ውጤትን ላልተወሰኑ ትምህርት ቤቶች መላክ ይችላሉ።',
    featAffordable1: '✓ ያልተገደበ ነጻ የፈተና ልምምድ',
    featAffordable2: '✓ ውጤትን ላልተወሰኑ ት/ቤቶች በነጻ መላክ',
    featAffordable3: '✓ እርዳታ ለሚሹ ቤተሰቦች የክፍያ ቅነሳ',

    practiceEyebrow: 'የቀጥታ በይነተገናኝ የፈተና ልምምድ',
    practiceTitle: 'ፈተናውን ከመውሰድዎ በፊት በተግባር ይለማመዱ',
    practiceSubtitle: 'በአማርኛ እና በግዕዝ ቋንቋዎች የተዘጋጁ እውነተኛ የናሙና ጥያቄዎችን ይሞክሩ። መልስዎን ወዲያውኑ አረጋግጠው ውጤትዎን ይመልከቱ።',
    practiceQuestion: 'ጥያቄ',
    practiceOf: 'ከ',
    practiceAdaptiveMode: '⏱️ አዳፕቲቭ የልምምድ ሞድ',
    practiceCheckAnswer: 'መልስ አረጋግጥ',
    practiceNextQuestion: 'ቀጣይ ጥያቄ →',
    practiceRestart: 'እንደገና ጀምር',
    practiceTakeFull: 'ሙሉውን ይፋዊ ፈተና ውሰድ ($29)',
    practiceCorrectBadge: '🎉 ጎበዝ! (በትክክል ተመልሷል)',
    practiceKeepTryingBadge: '⚠️ በርታ! እንደገና ሞክር',

    scoresEyebrow: 'ሁሉን አቀፍ ምዘና እና ማረጋገጫ',
    scoresTitle: 'የቋንቋ ችሎታዎትን በሙሉ የሚያሳይ የውጤት ሪፖርት',
    scoresSubtitle: 'የፊደልኪድስ የኢትዮጵያ ቋንቋዎች ፈተና አጠቃላይ ውጤቱን ከ 10 እስከ 160 በሚደርስ መስፈርት የሚያቀርብ ሲሆን አራት ዋና ዋና የክህሎት ንዑሳን ውጤቶችን ያካትታል።',
    subscoresHeading: 'አራት የተቀናጁ ንዑሳን ውጤቶች',
    subscoreLitName: 'ንባብ እና ጽሕፈት (Literacy)',
    subscoreLitAm: 'የግዕዝ ፊደላትን ማንበብና ቃላትን በትክክል መጻፍ',
    subscoreLitDesc: 'ተፈታኙ የግዕዝ ፊደላትን የመለየት፣ ቤተሰቦቻቸውን የማወቅ እና የአማርኛ ቃላትን በትክክል የመጻፍ ችሎታ።',
    subscoreCompName: 'መረዳት (Comprehension)',
    subscoreCompAm: 'የአማርኛ ንግግሮችን እና ታሪኮችን የመረዳት አቅም',
    subscoreCompDesc: 'ተፈታኙ የሀገርኛ አማርኛ ተናጋሪዎችን ድምጽ፣ ታሪኮች እና ባህላዊ ጽንሰ-ሀሳቦችን የመረዳት ብቃት።',
    subscoreConvName: 'ንግግር (Conversation)',
    subscoreConvAm: 'በቀጥታ የመናገር እና የመግባባት ብቃት',
    subscoreConvDesc: 'ተፈታኙ አዳምጦ በትክክለኛ አጠራር እና ቃና በአማርኛ መልስ የመስጠት እና የመወያየት ችሎታ።',
    subscoreProdName: 'ፈጠራ (Production)',
    subscoreProdAm: 'አዳዲስ ዓረፍተ ነገሮችን የመገንባት አቅም',
    subscoreProdDesc: 'ተፈታኙ በራሱ አገላለጽ ዓረፍተ ነገሮችን የመመስረት፣ ባህላዊ ድርጊቶችን የመተረክ እና ስዕላትን የመግለጽ ብቃት።',
    certVerifiedBadge: '✓ የተረጋገጠ',
    certIssuedTo: 'ይህ ሰርተፊኬት የተሰጠው ለ፦',
    certCandidateName: 'ናሆም ታደሰ',
    certDate: 'የተፈተነበት ቀን፦ ኅዳር 2026 • በበይነመረብ የተረጋገጠ',
    certOverallTier: 'ከፍተኛ የፊደል ሊቅ',
    certOverallDesc: 'የላቀ የአማርኛ ንግግር ግንዛቤ፣ የፊደላት 1-7 ንባብ እና የግዕዝ ቁጥሮች አዋቂነት።',
    certSecurity: '🔒 በቱርሶ ክሪፕቶግራፊክ ዳታቤዝ የተጠበቀ',

    instEyebrow: 'ዓለም አቀፍ ተቀባይነት',
    instTitle: 'ከ500 በላይ በሚሆኑ የዲያስፖራ ተቋማት ተቀባይነት ያገኘ',
    instSubtitle: 'ለዲያስፖራ የሰንበት ትምህርት ቤት፣ ለባህላዊ ቋንቋ ማረጋገጫ ወይም ለወጣቶች የትምህርት ዕድሎች የፊደልኪድስ ውጤት በዓለም አቀፍ ደረጃ እውቅና አለው።',
    instCalloutTitle: 'የኢትዮጵያ ባህላዊ ትምህርት ቤት ወይም የማኅበረሰብ ማዕከል ኖት?',
    instCalloutDesc: 'ከተቋማችን ጋር አጋር በመሆን የተማሪዎትን ውጤት በቀጥታ ይቀበሉ፤ እንዲሁም በቅናሽ ዋጋ የፈተና ቫውቸሮችን ያግኙ።',
    instCalloutBtn: 'አጋር ይሁኑ',

    socialBadge: '🌍 ዓለም አቀፉን የዲያስፖራ ማኅበረሰባችንን ይቀላቀሉ',
    socialHeading: 'ከፊደልኪድስ ጋር በዓለም ዙሪያ ይገናኙ',
    socialSubheading: 'በሺዎች የሚቆጠሩ ኢትዮጵያውያን ቤተሰቦች፣ ወጣት ተማሪዎች እና አስተማሪዎች ጋር በመሆን የአማርኛ ፈተናዎችን፣ ቪዲዮዎችን እና የልጆች ውጤቶችን ያክብሩ!',

    footerDesc: 'በዓለም የመጀመሪያው በኮምፒውተር-አዳፕቲቭ የተዘጋጀ የኢትዮጵያ ቋንቋዎች የብቃት ማረጋገጫ ፈተና። በ Negus AI በፍቅርና በባህል የታነጸ ዘመናዊ ቴክኖሎጂ።',
    footerTestTakers: 'ለተፈታኞች',
    footerSchools: 'ለትምህርት ቤቶች',
    footerTech: 'Negus AI እና ባህል',
    footerCopy: '© 2026 ፊደልኪድስ። መብቱ በሕግ የተጠበቀ ነው። በ Negus AI 👑 ለኢትዮጵያውያን ልጆች የተዘጋጀ።',

    authTitleLogin: 'ግባ',
    authTitleSignUp: 'የልጆች አካውንት ክፈት',
    authSubLogin: 'የወላጅ ኢሜይል ወይም የልጁን ቅጽል ስም ያስገቡ',
    authSubSignUp: 'የወጣቱን አሳሽ የቋንቋ መማሪያ መለያ ያዘጋጁ',
    authLabelNickname: 'የልጁ ቅጽል ስም',
    authLabelAge: 'የልጁ ዕድሜ',
    authLabelAvatar: 'የማስኮት ምስል ይምረጡ',
    authPlaceholderUser: 'ኢሜይል ወይም የተጠቃሚ ስም',
    authPlaceholderPass: 'የይለፍ ቃል',
    authBtnLogin: 'ግባ',
    authBtnSignUp: 'መለያ ፍጠር (ወደ DB አስቀምጥ)',
    authConnecting: 'ከዳታቤዝ ጋር በመገናኘት ላይ...',
    authOr: 'ወይም',
    authGoogleBtn: 'በ GOOGLE መለያ ግባ',
    authAlreadyHave: 'መለያ አለዎት?',
    authDontHave: 'መለያ የለዎትም?',
    authForgot: 'ረሱት?',

    // Verification & Score Sharing (Spec Sections 1.2, 6.6, 6.7, 7.2)
    btnVerifyCert: 'ሰርተፍኬት አረጋግጥ',
    verifyCertModalTitle: 'የሰርተፍኬት ትክክለኛነት ማረጋገጫ',
    verifyCertPlaceholder: 'የሰርተፍኬት መለያ ቁጥር (ምሳሌ፦ FK-2026-ET-9842)...',
    verifyCertSubmit: 'መረጃውን አረጋግጥ',
    btnShareScore: 'ውጤት አጋራ',
    shareScoreModalTitle: 'ይፋዊ የውጤት መላኪያ ስርዓት',
    shareRecipientLabel: 'ተቋም ወይም የትምህርት ቤት ስም ይምረጡ',
    shareEmailLabel: 'የተቀባይ ኢሜይል (አማራጭ)',
    shareSubmitBtn: 'አረጋግጥና ላክ',
    shareConsentDisclaimer: 'ይህንን ቁልፍ ሲጫኑ ይህን የተረጋገጠ የውጤት ሰነድ ለተመረጠው ተቋም ለመላክ ፈቃድ መስጠትዎን ያረጋግጣሉ።',
    legalDisclaimer: 'ፊደልኪድስ በ Negus AI የተፈጠረ ራሱን የቻለ የኢትዮጵያ ቋንቋዎች የብቃት ማረጋገጫ እና የመማሪያ መድረክ ነው። በዘመናዊ የመስመር ላይ ፈተናዎች አሰራር የተነሳሳ ሲሆን ከ Duolingo, Inc. ጋር ምንም አይነት ህጋዊ ግንኙነት የለውም።',
    parentConsentLabel: 'እኔ ወላጅ ወይም ህጋዊ ሞግዚት መሆኔን አረጋግጣለሁ፣ እንዲሁም ለዚህ ተማሪ የቋንቋ ምዘና ሙሉ ፈቃዴን እሰጣለሁ።',
    scaleBand1: '120–160፦ ከፍተኛ የቋንቋ ችሎታ (CEFR C1/C2)',
    scaleBand2: '90–119፦ መካከለኛ-ከፍተኛ ደረጃ (CEFR B2)',
    scaleBand3: '60–89፦ መካከለኛ ደረጃ (CEFR B1)',
    scaleBand4: '10–59፦ ጀማሪ ደረጃ (CEFR A1/A2)',
  },

  gez: {
    brandName: 'ፊደልኪድስ',
    brandSubbadge: 'ፈተና',
    brandTagline: 'ምስክረ ልሳነ ግዕዝ ወኢትዮጵያ 🇪🇹',

    navAbout: 'በእንተ ፈተና',
    navPractice: 'ተመክሮ',
    navScores: 'ኈለቆታት',
    navInstitutions: 'ማኅበራት',
    navAi: '✨ ግዕዝ AI',
    btnLogin: 'ቦእ',
    btnSignUp: 'ተጸሐፍ',
    btnLogout: 'ውፃእ',
    btnApplicantsHome: 'ውስተ መበቀል',

    toggleDarkMode: 'ቀይር ውስተ ጽልመት',
    toggleLightMode: 'ቀይር ውስተ ብርሃን',
    langSelectLabel: 'ልሳን',

    heroEyebrowBadge: 'ሐዲስ',
    heroEyebrowText: 'ዓመተ ፳፻፳፮ መሥፈርት ልሳነ ግዕዝ ወአምሐራ',
    heroTitle: 'ቀሊል፣ ቅልጡፍ ወኅሩይ ፈተና ልሳነ ኢትዮጵያ',
    heroSubtitle: 'ፈትኑ ምእራፈ ልሳነ ግዕዝ ወአምሐራ ውስተ ኩሉ ብሔር በበይነመረብ። ውስተ ፵፭ ደቂቅ ፈጽሙ ወረከቡ ጽሕፈተ ምስክር ውስተ ፵፰ ሰዓት። ተወካፊ ውስተ ኩሉ አብያተ ትምህርት ወማኅበራት።',
    heroBtnPractice: 'ተመከሩ በከንቱ',
    heroBtnBuyTest: 'ተሣየጡ ፈተና • ፳፱ ዶላር',
    heroTrust1: 'ዘእንበለ ጉዞ ውስተ ማእከለ ፈተና',
    heroTrust2: 'በኅሊናዊ መሣሪያ AI',
    heroTrust3: 'ተካፈሉ ኈለቆ በከንቱ',

    simCardTitle: 'ይፋዊ ፈተና ፊደልኪድስ',
    simCardSub: 'መመዘኒ ኅሊናዊ',
    simCardLive: '🔴 ቀጥታ ተመክሮ',
    simTabSample: 'ሕቶ ዘአብነት',
    simTabFormat: 'ስርዓተ ፈተና',
    simPromptLabel: 'ቃለ ድምፅ (Addis AI)፦',
    simSpeakerAmharic: 'እንኳን ደህና መጣችሁ!',
    simHearAudio: '🔊 ስማዕ ቃለ',
    simOpt1: 'እንኳን ደህና መጣችሁ! (በሰላም መጻእክሙ)',
    simOpt2: 'ደህና እደሩ! (በሰላም ኩኑ)',
    simOpt3: 'አመሰግናለሁ! (እግዚአብሔር ይሴብሕ)',
    simAdaptiveDifficulty: 'ደረጃ ፈተና',
    simLevelVal: 'ደረጃ ፬ • አዕሩክ ፊደል',
    simDuration: 'ጊዜ ፈተና',
    simScale: 'መሥፈርት',
    simTurnaround: 'መገለፂ ኈለቆ',
    simDurationVal: '፵፭ ደቂቅ',
    simScaleVal: '፲-፻፷',
    simTurnaroundVal: '፵፰ ሰዓት',
    simSetup1: 'ዝግጅት፦ ጽሙን ቤት፣ ኮምፒውተር፣ ካሜራ፣ ማይክሮፎን',
    simSetup2: 'AI ዐቃቢ፦ እሙን ወጽኑዕ ዐቃቤ ፈተና',
    simSetup3: 'ኩለንተናዊ፦ አንብቦ፣ ስሚዕ፣ ጽሒፍ ወተናግሮ',
    simBtnTryAi: '✨ ተመከሩ ልሳነ ግዕዝ AI',
    simFooterCertified: '⚡ ፍጹም በ Addis-Aleph AI ወ Turso DB',
    simBtnTryFull: 'ተመከሩ ኩሎ ፈተና →',

    featEyebrow: 'ሠናይ ተመክሮ ፈተና',
    featTitle: 'ለወጣት ወለሕፃናት ዘተዳለወ',
    featSubtitle: 'ቀዳሚ ፈተናታት ነዊኅ ጉዞ ወብዙኅ ድካም ይፈቅድ ነበረ። የፊደልኪድስ ፈተና ግና ምስክረ ልሳን ውስተ ቤትክሙ ያበጽሕ።',
    featConvenientTitle: 'ሠናይ ወቀሊል',
    featConvenientDesc: 'ፈትኑ በኮምፒውተር እም ውስተ ቤትክሙ ዘእንበለ ድካም ወጉዞ። በማእከለ ዓለም ኩሉ ጊዜ ክፍት ውእቱ።',
    featConvenient1: '✓ ፳፬/፯ ክፍት ውስተ ፫፻፷፭ ዕለታት',
    featConvenient2: '✓ ውስተ ጽሙን ወፍቁር ቤት',
    featConvenient3: '✓ ይስማማዕ ለሕፃናት ወለወጣቶች',
    featFastTitle: 'ቅልጡፍ',
    featFastDesc: 'ፈጽሙ ውስተ ፵፭ ደቂቅ ወረከቡ ጽሕፈተ ምስክር ዘተረጋገጠ ውስተ ፵፰ ሰዓት።',
    featFast1: '✓ ፵፭ ደቂቅ ዘይወስድ ፈተና',
    featFast2: '✓ ኈለቆ ውስተ ፵፰ ሰዓት',
    featFast3: '✓ ጽሕፈተ ምስክር ዲጂታል',
    featAffordableTitle: 'ኅሩይ ወተመጣጣኝ',
    featAffordableDesc: 'በ ፳፱ ዶላር ብቻ። ተመክሮ ፈተና በከንቱ ውእቱ፤ ፈኑ ኈለቆታትክሙ ውስተ ኩሉ አብያተ ትምህርት።',
    featAffordable1: '✓ ተመክሮ በከንቱ ዘእንበለ ክፍሊት',
    featAffordable2: '✓ ፈኑ ኈለቆ ውስተ ኩሉ ማኅበራት',
    featAffordable3: '✓ ረድኤት ለሕዝብ ዘይፈቅዱ',

    practiceEyebrow: 'ተመክሮ ፈተና ዘቀጥታ',
    practiceTitle: 'ተመከሩ ዘንተ ፈተና ቅድመ ትትፈተኑ',
    practiceSubtitle: 'በልሳነ ግዕዝ ወአምሐራ ዘተዘጋጀ ሕቶታት ተመከሩ። ረከቡ ፍጹም አእምሮ ውስተ እደዊክሙ።',
    practiceQuestion: 'ሕቶ',
    practiceOf: 'እም',
    practiceAdaptiveMode: '⏱️ ተመክሮ አዳፕቲቭ',
    practiceCheckAnswer: 'አረጋግፅ መልስ',
    practiceNextQuestion: 'ቀጣይ ሕቶ →',
    practiceRestart: 'እም ሐዲስ ጀምር',
    practiceTakeFull: 'ተፈተኑ ኩሎ ይፋዊ ፈተና (፳፱ ዶላር)',
    practiceCorrectBadge: '🎉 ሠናይ! (ፈጸምከ በትክክል)',
    practiceKeepTryingBadge: '⚠️ ጽናዕ! ተመከር ካዕበ',

    scoresEyebrow: 'ምእራፍ ኈለቆታት ወምስክር',
    scoresTitle: 'ሙሉዕ ኈለቆ ዘልሳንክሙ',
    scoresSubtitle: 'ፈተና ፊደልኪድስ ያመልክት ኈለቆ እም ፲ እስከ ፻፷ ምስለ አርባዕቱ ንዑሳን ኈለቆታት።',
    subscoresHeading: 'አርባዕቱ ንዑሳን ኈለቆታት',
    subscoreLitName: 'አንብቦ ወጽሒፍ (Literacy)',
    subscoreLitAm: 'አንብቦ ፊደላት ወጽሒፈ ቃላት',
    subscoreLitDesc: 'ክሂሎት ለአንብቦ ፊደላተ ግዕዝ ወለጽሒፈ ቃላተ ልሳን።',
    subscoreCompName: 'አእምሮ ወተረድኦ (Comprehension)',
    subscoreCompAm: 'ተረድኦ ቃላት ወስሚዕ',
    subscoreCompDesc: 'ክሂሎት ለስሚዐ ቃለ ልሳን ወተረድኦ ምሥጢረ ነገራት።',
    subscoreConvName: 'ተናግሮ (Conversation)',
    subscoreConvAm: 'ንግግር ወተዘክሮ',
    subscoreConvDesc: 'ክሂሎት ለተናግሮ በልሳነ አምሐራ ወግዕዝ ምስለ ቅኑዕ አነባበብ።',
    subscoreProdName: 'አፍርሆ (Production)',
    subscoreProdAm: 'ፈጠራ ወተግባር',
    subscoreProdDesc: 'ክሂሎት ለምሥራተ ዐረፍተ ነገር ወተረካ ነገራት።',
    certVerifiedBadge: '✓ ዘተረጋገጠ',
    certIssuedTo: 'ጽሕፈተ ምስክር ለ፦',
    certCandidateName: 'ናሆም ታደሰ',
    certDate: 'ዕለተ ፈተና፦ ኅዳር ፳፻፳፮ • ብሩህ ወእሙን',
    certOverallTier: 'ሊቀ ፊደል (Fidel Scholar)',
    certOverallDesc: 'ፍጹም ተረድኦ ልሳነ አምሐራ ወንባበ ኈለቆታተ ግዕዝ ፩-፻።',
    certSecurity: '🔒 ዕቁብ በቱርሶ ዳታቤዝ',

    instEyebrow: 'ተቀባይነት ውስተ ዓለም',
    instTitle: 'ተወካፊ ውስተ ፭፻+ አብያተ ትምህርት ወማኅበራት',
    instSubtitle: 'ውስተ ኩሉ ሀገራት ለዘሀለዉ አብያተ ክርስቲያናት ወማኅበራት ኈለቆ ፊደልኪድስ ፍጹም እሙን ውእቱ።',
    instCalloutTitle: 'ቤት ትምህርት ወማኅበረ ኢትዮጵያ አንትሙኑ?',
    instCalloutDesc: 'ኩኑ አጋር ምስሌነ ወረከቡ ጽሕፈተ ምስክረ ተማሪዎችክሙ በቅልጡፍ።',
    instCalloutBtn: 'ኩኑ አጋር ምስሌነ',

    socialBadge: '🌍 ተሳተፉ ምስለ ማኅበረ ዲያስፖራ',
    socialHeading: 'ተዋሀዱ ምስለ ፊደልኪድስ ውስተ ዓለም',
    socialSubheading: 'ምስለ አእላፍ አዕሩክ፣ ወላጆች ወመምህራን ተካፈሉ ፍሥሐ ልሳነ ግዕዝ ወኢትዮጵያ!',

    footerDesc: 'ቀዳሚ ፈተና ዘልሳነ ግዕዝ ወኢትዮጵያ በኮምፒውተር። ተገብረ በ Negus AI በፍቅር ወበጥበብ።',
    footerTestTakers: 'ለተፈታኞች',
    footerSchools: 'ለአብያተ ትምህርት',
    footerTech: 'Negus AI ወጥበብ',
    footerCopy: '© ፳፻፳፮ ፊደልኪድስ። ኩሉ መብት ዕቁብ ውእቱ። ተገብረ በ Negus AI 👑 ለሕፃናተ ኢትዮጵያ።',

    authTitleLogin: 'ቦእ',
    authTitleSignUp: 'ተጸሐፍ ውስተ መዝገብ',
    authSubLogin: 'አብእ ኢሜይል ዘወላዲ አው ቅጽል ስም',
    authSubSignUp: 'አዳልው መለያ ለወጣት ተማሪ',
    authLabelNickname: 'ቅጽል ስመ ሕፃን',
    authLabelAge: 'ዕድሜ ሕፃን',
    authLabelAvatar: 'ኅረይ ምስለ ማስኮት',
    authPlaceholderUser: 'ኢሜይል አው ስመ ተጠቃሚ',
    authPlaceholderPass: 'ኅቡእ ቃል (Password)',
    authBtnLogin: 'ቦእ',
    authBtnSignUp: 'ፍጠር መለያ (ዕቀብ ውስተ DB)',
    authConnecting: 'ይትዋሀድ ምስለ ዳታቤዝ...',
    authOr: 'አው',
    authGoogleBtn: 'ቦእ በ GOOGLE',
    authAlreadyHave: 'ቦኑ መለያ?',
    authDontHave: 'አልብክሙኑ መለያ?',
    authForgot: 'ረሳዕከኑ?',

    // Verification & Score Sharing (Spec Sections 1.2, 6.6, 6.7, 7.2)
    btnVerifyCert: 'አረጋግጽ ሰርተፊኬተ',
    verifyCertModalTitle: 'ምርመራ ወማረጋገጺ ሰርተፊኬት',
    verifyCertPlaceholder: 'አብእ መለያ ሰርተፊኬት (ምሳሌ፦ FK-2026-ET-9842)...',
    verifyCertSubmit: 'መርምር ሰነደ',
    btnShareScore: 'ፈኑ ውጤተ',
    shareScoreModalTitle: 'መፈነዊ ይፋዊ ውጤት',
    shareRecipientLabel: 'ኅረይ ተቋመ ዘይትፈነው ሎቱ',
    shareEmailLabel: 'ኢሜይል ዘተቀባይ (አማራጭ)',
    shareSubmitBtn: 'አረጋግጽ ወፈኑ',
    shareConsentDisclaimer: 'ትሁብ ፈቃደ ከመ ይፈነው ዝንቱ ውጤት ኀበ ተቋም ዘኀረይከ።',
    legalDisclaimer: 'ፊደልኪድስ ውእቱ መድረክ ዘብቃት ወትምህርት ዘኢትዮጵያ ዘተገብረ በ Negus AI። ኀበ Duolingo, Inc. አልቦቱ ኅብረት።',
    parentConsentLabel: 'አነ ወላዲ አው ሞግዚት ወእሁብ ፈቃደ ለፈተናሁ ለዝንቱ ሕፃን።',
    scaleBand1: '፻፳–፻፷፦ ብቁዕ ወምሁር (CEFR C1/C2)',
    scaleBand2: '፺–፻፲፱፦ ማዕከላዊ-ላዕላይ (CEFR B2)',
    scaleBand3: '፷–፹፱፦ ማዕከላዊ (CEFR B1)',
    scaleBand4: '፲–፶፱፦ ጀማሪ (CEFR A1/A2)',
  },
};
