import type { LangCode } from '../types/game';

export interface LegalStrings {
  navAbout: string;
  navContact: string;
  backToGame: string;
  footerLinks: {
    about: string;
    privacy: string;
    cookies: string;
    legal: string;
    contact: string;
    cookieSettings: string;
  };
  examplesHeading: string;
  examples: {
    title: string;
    problem: string;
    solution: string;
  }[];
  consent: {
    title: string;
    description: string;
    essentialLabel: string;
    essentialDesc: string;
    adsLabel: string;
    adsDesc: string;
    acceptAll: string;
    rejectNonEssential: string;
    savePrefs: string;
    customize: string;
    privacyLink: string;
    cookiesLink: string;
  };
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    methodologyTitle: string;
    methodologyPoints: string[];
  };
  privacy: {
    title: string;
    updated: string;
    intro: string;
    adsenseTitle: string;
    adsenseParagraphs: string[];
    adsSettingsLabel: string;
    aboutAdsLabel: string;
    localStorageTitle: string;
    localStorageBody: string;
    rightsTitle: string;
    rightsBody: string;
  };
  cookies: {
    title: string;
    updated: string;
    intro: string;
    tableHeaders: [string, string, string, string];
    rows: [string, string, string, string][];
    manageTitle: string;
    manageBody: string;
    openSettingsBtn: string;
  };
  legal: {
    title: string;
    updated: string;
    ownerTitle: string;
    ownerItems: { label: string; value: string }[];
    termsTitle: string;
    termsParagraphs: string[];
  };
  contact: {
    title: string;
    subtitle: string;
    reasonsTitle: string;
    reasons: string[];
    directEmailLabel: string;
    formTitle: string;
    nameLabel: string;
    emailLabel: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    sendMailto: string;
    copyMessage: string;
    copiedNotice: string;
    validationError: string;
  };
}

export const LEGAL_LOCALES: Record<LangCode, LegalStrings> = {
  en: {
    navAbout: 'About',
    navContact: 'Contact',
    backToGame: 'Back to LogicMathCue',
    footerLinks: {
      about: 'About Us',
      privacy: 'Privacy Policy',
      cookies: 'Cookies Policy',
      legal: 'Legal Notice',
      contact: 'Contact',
      cookieSettings: 'Cookie Preferences',
    },
    examplesHeading: 'Worked Examples (Step-by-Step)',
    examples: [
      {
        title: 'Mental Math — Difference of Squares Shortcut',
        problem: 'Compute 26² − 22² quickly without squaring either number.',
        solution: 'Apply (a − b)(a + b): (26 − 22) × (26 + 22) = 4 × 48 = 192 in seconds.',
      },
      {
        title: 'Logic Riddle — Contradiction Pairing',
        problem: 'Box A: “Not in A.” Box B: “In C.” Box C: “B is lying.” Only one is true.',
        solution: 'B and C directly contradict each other, so the single truth is among them. Thus A is false, placing the key in Box A.',
      },
      {
        title: 'Math Puzzle — Second-Order Sequence',
        problem: 'Complete the sequence: 4, 7, 13, 22, 34, ?',
        solution: 'First differences are +3, +6, +9, +12 (growing by +3). Next difference is +15, giving 34 + 15 = 49.',
      },
    ],
    consent: {
      title: 'Privacy & Cookie Preferences (GDPR / TCF v2.2)',
      description:
        'LogicMathCue stores your game scores and language choice locally. With your consent, Google and third-party ad partners use cookies (such as DoubleClick) to serve and measure ads.',
      essentialLabel: 'Strictly Necessary Storage',
      essentialDesc: 'Required for language preference, consent choice, and local game records (localStorage).',
      adsLabel: 'Advertising & Personalization (Google AdSense / IAB TCF)',
      adsDesc: 'Allows third-party vendors, including Google, to serve personalized or non-personalized ads.',
      acceptAll: 'Accept All',
      rejectNonEssential: 'Essential Only',
      savePrefs: 'Save Preferences',
      customize: 'Customize',
      privacyLink: 'Privacy Policy',
      cookiesLink: 'Cookies Policy',
    },
    about: {
      title: 'About LogicMathCue & Bastelar',
      subtitle: 'Independent educational brain-training tools built for clarity, accuracy, and friendly competition.',
      paragraphs: [
        'LogicMathCue is part of the Bastelar digital tools project (bastelar.com), created to offer clean, distraction-free web utilities and educational challenges that run directly in your browser without mandatory accounts or invasive tracking.',
        'Our goal is to make daily mental arithmetic, deductive reasoning, and mathematical pattern recognition genuinely engaging. Instead of passive flashcards, every round pairs deterministic problem generation with static LogicMathSvg diagrams and shareable WhatsApp challenge links.',
        'All mathematical generators and logic riddles are authored, algebraically verified, and translated across 10 languages by our editorial team so every challenge has one unambiguous solution and a clear step-by-step explanation.',
      ],
      methodologyTitle: 'How We Verify & Maintain Quality',
      methodologyPoints: [
        'Deterministic PRNG seeds guarantee that two players opening the same ?c= link receive the exact same sequence of questions and options.',
        'Mental math templates verify exact integer divisibility and valid distractor bounds before rendering.',
        'Logic riddles and sequences include explicit hints and mathematical proofs so players learn from every mistake.',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      updated: 'Last updated: December 2026',
      intro:
        'At LogicMathCue (logicmathcue.bastelar.com), operated by Bastelar (bastelar.com), we respect your privacy. Game state, scores, and personal notes run locally in your browser without sending personal data to backend servers.',
      adsenseTitle: 'Google AdSense & Third-Party Advertising Cookies',
      adsenseParagraphs: [
        'Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites on the Internet.',
        'Google’s use of advertising cookies (including the DoubleClick cookie) enables it and its partners to serve ads to users based on their visit to logicmathcue.bastelar.com, bastelar.com, and/or other sites on the Internet.',
        'Users in the European Economic Area (EEA) and the UK can manage or withdraw consent at any time using our Cookie Preferences panel. You may also opt out of personalized advertising by visiting Google Ads Settings or opt out of a third-party vendor’s use of cookies for personalized advertising by visiting AboutAds.',
      ],
      adsSettingsLabel: 'Manage Google Ads Settings (adssettings.google.com)',
      aboutAdsLabel: 'Opt out via AboutAds (aboutads.info)',
      localStorageTitle: 'Local Browser Storage (localStorage)',
      localStorageBody:
        'Your high scores, best streak, round history, nickname, and strategy notes are stored exclusively in your browser’s localStorage. You can export, import, or delete them at any moment from the Records & Notes panel.',
      rightsTitle: 'Your Data Protection Rights (GDPR)',
      rightsBody:
        'Under the EU General Data Protection Regulation (GDPR), you have the right to access, rectify, erase, restrict, or object to the processing of personal data. Contact us at contacto@bastelar.com for any privacy request.',
    },
    cookies: {
      title: 'Cookies & Local Storage Policy',
      updated: 'Last updated: December 2026',
      intro:
        'This policy explains what cookies and browser storage technologies LogicMathCue uses, why we use them, and how you can control them under EU ePrivacy and GDPR rules.',
      tableHeaders: ['Name / Technology', 'Provider', 'Purpose', 'Duration'],
      rows: [
        ['logicmathcue_storage_v1', 'LogicMathCue (localStorage)', 'Stores personal high scores, streaks, history, and notes locally.', 'Until cleared by user'],
        ['logicmathcue_lang_v1', 'LogicMathCue (localStorage)', 'Remembers your selected interface language.', 'Until cleared by user'],
        ['logicmathcue_consent_v1', 'LogicMathCue (localStorage)', 'Stores your GDPR / TCF consent preferences.', '12 months / user reset'],
        ['IDE / DSID / __gads (if enabled)', 'Google AdSense / DoubleClick', 'Measures ad performance and serves relevant or non-personalized ads.', 'Per Google policy'],
      ],
      manageTitle: 'Managing Your Consent',
      manageBody:
        'You can update or withdraw your consent preferences at any time without affecting access to the game, or configure your browser to block third-party cookies.',
      openSettingsBtn: 'Open Cookie Preferences',
    },
    legal: {
      title: 'Legal Notice',
      updated: 'Last updated: December 2026',
      ownerTitle: 'Publisher & Responsible Entity',
      ownerItems: [
        { label: 'Publisher / Project', value: 'Bastelar — Independent Web Utilities (bastelar.com)' },
        { label: 'Subdomain', value: 'https://logicmathcue.bastelar.com' },
        { label: 'Location', value: 'Madrid, Spain (European Union)' },
        { label: 'Contact Email', value: 'contacto@bastelar.com' },
      ],
      termsTitle: 'Terms of Use, Intellectual Property & Affiliate Disclosure',
      termsParagraphs: [
        'Access to LogicMathCue is free and intended for educational brain training and friendly competition. No registration or payment is required.',
        'All source code, SVG schematics, and editorial explanations are owned by Bastelar. Users may share deterministic challenge URLs and print personal score sheets for non-commercial use.',
        'Affiliate disclosure: LogicMathCue participates in the Amazon EU Associates Programme (bastelar-21) on Amazon.es and may earn commissions from qualifying purchases at no additional cost to users.',
      ],
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Have a question, found a riddle edge case, or want to exercise a privacy right? Reach us directly.',
      reasonsTitle: 'When to Write to Us',
      reasons: [
        'Technical support or browser compatibility feedback on LogicMathCue.',
        'Suggestions for new mental math drills, logic riddles, or translations.',
        'GDPR privacy inquiries, cookie consent questions, or legal notices.',
      ],
      directEmailLabel: 'Direct email:',
      formTitle: 'Send a Message',
      nameLabel: 'Your Name',
      emailLabel: 'Your Email',
      topicLabel: 'Topic',
      topics: ['Technical Support', 'Puzzle / Translation Suggestion', 'Privacy & GDPR Rights', 'Other Inquiry'],
      messageLabel: 'Message',
      messagePlaceholder: 'Describe your question or suggestion clearly…',
      sendMailto: 'Open in Email App (mailto)',
      copyMessage: 'Copy Message & Email',
      copiedNotice: 'Message copied. Send it to contacto@bastelar.com.',
      validationError: 'Please fill in your name and message before sending.',
    },
  },

  es: {
    navAbout: 'Nosotros',
    navContact: 'Contacto',
    backToGame: 'Volver a LogicMathCue',
    footerLinks: {
      about: 'Sobre nosotros',
      privacy: 'Privacidad (AdSense)',
      cookies: 'Política de Cookies',
      legal: 'Aviso Legal',
      contact: 'Contacto',
      cookieSettings: 'Configurar Cookies',
    },
    examplesHeading: 'Ejemplos Prácticos Resueltos Paso a Paso',
    examples: [
      {
        title: 'Cálculo Mental — Diferencia de cuadrados',
        problem: 'Calcula mentalmente 26² − 22² sin elevar cada número al cuadrado.',
        solution: 'Aplica (a − b)(a + b): (26 − 22) × (26 + 22) = 4 × 48 = 192 en tres segundos.',
      },
      {
        title: 'Acertijo Lógico — Emparejamiento de contradicciones',
        problem: 'Caja A: «No está en A». Caja B: «Está en C». Caja C: «B miente». Solo una es verdad.',
        solution: 'B y C se contradicen directamente, luego la única verdad está entre ellas. Así A es falsa y la llave está en la Caja A.',
      },
      {
        title: 'Acertijo Matemático — Sucesión de segundo orden',
        problem: 'Completa la sucesión: 4, 7, 13, 22, 34, ?',
        solution: 'Las diferencias son +3, +6, +9, +12 (crecen +3 cada paso). La siguiente diferencia es +15 → 34 + 15 = 49.',
      },
    ],
    consent: {
      title: 'Preferencias de Privacidad y Cookies (RGPD / TCF v2.2)',
      description:
        'LogicMathCue guarda tus puntuaciones e idioma en local. Con tu consentimiento, Google y socios publicitarios utilizan cookies (como DoubleClick) para mostrar y medir anuncios.',
      essentialLabel: 'Almacenamiento estrictamente necesario',
      essentialDesc: 'Imprescindible para guardar idioma, consentimiento y tus marcas locales (localStorage).',
      adsLabel: 'Publicidad y personalización (Google AdSense / IAB TCF)',
      adsDesc: 'Permite a proveedores terceros, incluido Google, mostrar anuncios personalizados o no personalizados.',
      acceptAll: 'Aceptar todas',
      rejectNonEssential: 'Solo esenciales',
      savePrefs: 'Guardar preferencias',
      customize: 'Configurar',
      privacyLink: 'Política de Privacidad',
      cookiesLink: 'Política de Cookies',
    },
    about: {
      title: 'Sobre nosotros — LogicMathCue y Bastelar',
      subtitle: 'Herramientas educativas independientes diseñadas para entrenar el ingenio sin distracciones.',
      paragraphs: [
        'LogicMathCue forma parte del proyecto de utilidades web Bastelar (bastelar.com), nacido para ofrecer herramientas educativas y retos interactivos rápidos que funcionan íntegramente en el navegador sin registro ni rastreo invasivo.',
        'Nuestro propósito es hacer que el entrenamiento diario de cálculo mental, deducción lógica y reconocimiento de patrones numéricos sea ágil y social. Por ello cada partida genera una semilla determinista compartible por WhatsApp para competir en igualdad de condiciones.',
        'Todos los generadores aritméticos, acertijos lógicos y esquemas SVG han sido diseñados, verificados matemáticamente y traducidos a 10 idiomas por nuestro equipo para garantizar enunciados claros, una única solución exacta y explicación paso a paso.',
      ],
      methodologyTitle: 'Cómo seleccionamos y verificamos los contenidos',
      methodologyPoints: [
        'Semillas deterministas (PRNG) aseguran que dos jugadores con el mismo enlace ?c= resuelvan exactamente las mismas preguntas.',
        'Las plantillas de cálculo mental validan divisibilidad entera y distractores plausibles antes de mostrarse.',
        'Cada acertijo incluye una pista estratégica y su demostración lógica para consolidar el aprendizaje.',
      ],
    },
    privacy: {
      title: 'Política de Privacidad',
      updated: 'Última actualización: diciembre de 2026',
      intro:
        'En LogicMathCue (logicmathcue.bastelar.com), operado por Bastelar (bastelar.com), protegemos tu privacidad. El juego, las marcas y tus notas se ejecutan de forma local en tu navegador sin enviar datos personales a servidores propios.',
      adsenseTitle: 'Cláusula específica de Google AdSense y cookies de terceros',
      adsenseParagraphs: [
        'Proveedores terceros, incluido Google, utilizan cookies para mostrar anuncios relevantes basados en las visitas anteriores del usuario a este sitio web o a otros sitios web de Internet.',
        'El uso de cookies publicitarias por parte de Google (como la cookie de DoubleClick) permite a Google y a sus socios mostrar anuncios a los usuarios en función de su visita a logicmathcue.bastelar.com, bastelar.com y/o a otros sitios de Internet.',
        'Los usuarios del Espacio Económico Europeo (EEE) pueden gestionar o retirar su consentimiento en cualquier momento desde nuestro panel de Configuración de Cookies. Asimismo, puedes inhabilitar la publicidad personalizada en la página de Configuración de Anuncios de Google o gestionar cookies de terceros en AboutAds.',
      ],
      adsSettingsLabel: 'Inhabilitar publicidad personalizada en Google (adssettings.google.com)',
      aboutAdsLabel: 'Gestionar cookies de publicidad de terceros (aboutads.info)',
      localStorageTitle: 'Almacenamiento local (localStorage)',
      localStorageBody:
        'Tus mejores puntuaciones, racha máxima, historial de partidas, alias y notas estratégicas se almacenan exclusivamente en el localStorage de tu navegador. Puedes exportarlos, importarlos o borrarlos en cualquier momento desde el panel de Marcas y Notas.',
      rightsTitle: 'Derechos de protección de datos (RGPD)',
      rightsBody:
        'Conforme al Reglamento General de Protección de Datos (RGPD), puedes ejercer tus derechos de acceso, rectificación, supresión, limitación u oposición escribiendo a contacto@bastelar.com.',
    },
    cookies: {
      title: 'Política de Cookies y Almacenamiento Local',
      updated: 'Última actualización: diciembre de 2026',
      intro:
        'Esta página detalla qué cookies y tecnologías de almacenamiento local utiliza LogicMathCue y cómo puedes aceptarlas, rechazarlas o revocarlas conforme al RGPD y la LSSI-CE.',
      tableHeaders: ['Nombre / Tecnología', 'Proveedor', 'Finalidad', 'Duración'],
      rows: [
        ['logicmathcue_storage_v1', 'LogicMathCue (localStorage)', 'Guarda récords, rachas, historial y notas del usuario en local.', 'Hasta borrado manual'],
        ['logicmathcue_lang_v1', 'LogicMathCue (localStorage)', 'Recuerda el idioma elegido en la interfaz.', 'Hasta borrado manual'],
        ['logicmathcue_consent_v1', 'LogicMathCue (localStorage)', 'Almacena tu elección de consentimiento RGPD / TCF.', '12 meses / reinicio'],
        ['IDE / DSID / __gads (si se habilitan)', 'Google AdSense / DoubleClick', 'Publicidad personalizada o no personalizada y medición de anuncios.', 'Según política de Google'],
      ],
      manageTitle: 'Cómo gestionar o revocar las cookies',
      manageBody:
        'Puedes cambiar tu consentimiento en cualquier momento pulsando el botón inferior sin perder acceso al juego, o configurar tu navegador para bloquear cookies de terceros.',
      openSettingsBtn: 'Abrir Configuración de Cookies',
    },
    legal: {
      title: 'Aviso Legal',
      updated: 'Última actualización: diciembre de 2026',
      ownerTitle: 'Identidad del responsable',
      ownerItems: [
        { label: 'Titular / Proyecto', value: 'Bastelar — Utilidades Web Educativas (bastelar.com)' },
        { label: 'Subdominio', value: 'https://logicmathcue.bastelar.com' },
        { label: 'Domicilio / Ciudad', value: 'Madrid, España (Unión Europea)' },
        { label: 'Correo electrónico de contacto', value: 'contacto@bastelar.com' },
      ],
      termsTitle: 'Condiciones de uso, propiedad intelectual y afiliación',
      termsParagraphs: [
        'El acceso y uso de LogicMathCue es gratuito, educativo y sin registro previo.',
        'El código fuente, los esquemas SVG y los textos explicativos pertenecen a Bastelar. Se permite compartir enlaces deterministas de reto e imprimir hojas de puntuación para uso personal o docente.',
        'Aviso de afiliación: LogicMathCue participa en el Programa de Afiliados de Amazon España (bastelar-21) en amazon.es y puede percibir comisiones por compras adscritas sin coste adicional para el usuario.',
      ],
    },
    contact: {
      title: 'Contacto',
      subtitle: '¿Tienes dudas técnicas, sugerencias de acertijos o consultas sobre privacidad? Escríbenos directamente.',
      reasonsTitle: 'Para qué puedes escribirnos',
      reasons: [
        'Soporte técnico o aviso de errores en cualquier idioma o navegador.',
        'Propuestas de nuevos retos matemáticos, acertijos lógicos o mejoras.',
        'Ejercicio de derechos de privacidad (RGPD), cookies o consultas legales.',
      ],
      directEmailLabel: 'Correo directo:',
      formTitle: 'Formulario de contacto',
      nameLabel: 'Tu nombre',
      emailLabel: 'Tu correo electrónico',
      topicLabel: 'Motivo',
      topics: ['Soporte técnico', 'Sugerencia de reto o traducción', 'Privacidad y derechos RGPD', 'Otra consulta'],
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntanos tu consulta o sugerencia…',
      sendMailto: 'Enviar con tu gestor de correo (mailto)',
      copyMessage: 'Copiar mensaje y correo',
      copiedNotice: 'Mensaje copiado. Envíalo a contacto@bastelar.com.',
      validationError: 'Por favor, indica tu nombre y mensaje antes de enviar.',
    },
  },

  fr: {
    navAbout: 'À propos',
    navContact: 'Contact',
    backToGame: 'Retour à LogicMathCue',
    footerLinks: {
      about: 'À propos',
      privacy: 'Confidentialité (AdSense)',
      cookies: 'Politique de Cookies',
      legal: 'Mentions Légales',
      contact: 'Contact',
      cookieSettings: 'Préférences Cookies',
    },
    examplesHeading: 'Exemples Pratiques Résolus Étape par Étape',
    examples: [
      {
        title: 'Calcul mental — Différence de carrés',
        problem: 'Calculez 26² − 22² sans calculer chaque carré.',
        solution: 'Utilisez (a − b)(a + b) : (26 − 22) × (26 + 22) = 4 × 48 = 192.',
      },
      {
        title: 'Énigme logique — Contradictions',
        problem: 'Boîte A : « Pas dans A ». B : « Dans C ». C : « B ment ». Une seule est vraie.',
        solution: 'B et C se contredisent ; l’unique vérité est l’une d’elles, donc A est faux et la clé est dans A.',
      },
      {
        title: 'Casse-tête — Suite du second ordre',
        problem: 'Complétez : 4, 7, 13, 22, 34, ?',
        solution: 'Les écarts sont +3, +6, +9, +12 (+3 par étape). Le suivant vaut +15 → 34 + 15 = 49.',
      },
    ],
    consent: {
      title: 'Préférences de confidentialité et cookies (RGPD / TCF v2.2)',
      description:
        'LogicMathCue conserve vos scores et votre langue localement. Avec votre accord, Google et des partenaires utilisent des cookies (dont DoubleClick) pour diffuser et mesurer les annonces.',
      essentialLabel: 'Stockage strictement nécessaire',
      essentialDesc: 'Requis pour la langue, le consentement et vos records locaux (localStorage).',
      adsLabel: 'Publicité et personnalisation (Google AdSense / IAB TCF)',
      adsDesc: 'Permet à des tiers, dont Google, d’afficher des annonces personnalisées ou non.',
      acceptAll: 'Tout accepter',
      rejectNonEssential: 'Essentiels uniquement',
      savePrefs: 'Enregistrer',
      customize: 'Personnaliser',
      privacyLink: 'Confidentialité',
      cookiesLink: 'Cookies',
    },
    about: {
      title: 'À propos de LogicMathCue et Bastelar',
      subtitle: 'Des outils éducatifs indépendants pour entraîner le calcul et la logique sans distraction.',
      paragraphs: [
        'LogicMathCue fait partie du projet Bastelar (bastelar.com), conçu pour proposer des utilitaires web rapides et des défis éducatifs fonctionnant entièrement dans le navigateur sans inscription.',
        'Notre objectif est de rendre l’entraînement quotidien au calcul mental et au raisonnement déductif stimulant grâce à des schémas SVG statiques et des défis partageables sur WhatsApp.',
        'Chaque générateur mathématique et chaque énigme est vérifié mathématiquement et traduit en 10 langues afin de garantir une solution unique et une explication claire.',
      ],
      methodologyTitle: 'Vérification et fiabilité des contenus',
      methodologyPoints: [
        'Les graines déterministes garantissent des questions strictement identiques via le lien ?c=.',
        'Les calculs vérifient la divisibilité exacte et des options plausibles.',
        'Chaque défi fournit un indice optionnel et une démonstration concise.',
      ],
    },
    privacy: {
      title: 'Politique de Confidentialité',
      updated: 'Dernière mise à jour : décembre 2026',
      intro:
        'LogicMathCue (logicmathcue.bastelar.com), édité par Bastelar (bastelar.com), respecte votre vie privée. Le jeu et vos notes fonctionnent localement dans votre navigateur.',
      adsenseTitle: 'Clause Google AdSense et cookies publicitaires tiers',
      adsenseParagraphs: [
        'Des fournisseurs tiers, y compris Google, utilisent des cookies pour diffuser des annonces en fonction des visites antérieures de l’utilisateur sur ce site ou sur d’autres sites Web.',
        'L’utilisation de cookies publicitaires par Google (notamment le cookie DoubleClick) lui permet, ainsi qu’à ses partenaires, de diffuser des annonces basées sur vos visites sur logicmathcue.bastelar.com et d’autres sites.',
        'Vous pouvez désactiver la publicité personnalisée via les Paramètres des annonces Google (adssettings.google.com) ou gérer les cookies tiers sur aboutads.info.',
      ],
      adsSettingsLabel: 'Paramètres des annonces Google (adssettings.google.com)',
      aboutAdsLabel: 'Désactiver via AboutAds (aboutads.info)',
      localStorageTitle: 'Stockage local (localStorage)',
      localStorageBody:
        'Vos scores, séries, historique et notes sont enregistrés uniquement dans votre navigateur via localStorage et peuvent être exportés ou supprimés à tout moment.',
      rightsTitle: 'Vos droits (RGPD)',
      rightsBody:
        'Conformément au RGPD, vous pouvez exercer vos droits d’accès, de rectification ou d’effacement en écrivant à contacto@bastelar.com.',
    },
    cookies: {
      title: 'Politique de Cookies',
      updated: 'Dernière mise à jour : décembre 2026',
      intro: 'Cette page décrit les cookies et stockages locaux utilisés par LogicMathCue et la façon de les contrôler.',
      tableHeaders: ['Nom', 'Fournisseur', 'Finalité', 'Durée'],
      rows: [
        ['logicmathcue_storage_v1', 'LogicMathCue (localStorage)', 'Records, historique et notes locales.', 'Jusqu’à suppression'],
        ['logicmathcue_lang_v1', 'LogicMathCue (localStorage)', 'Langue choisie.', 'Jusqu’à suppression'],
        ['logicmathcue_consent_v1', 'LogicMathCue (localStorage)', 'Préférences de consentement RGPD.', '12 mois'],
        ['IDE / DSID / __gads', 'Google AdSense / DoubleClick', 'Diffusion et mesure publicitaire.', 'Selon politique Google'],
      ],
      manageTitle: 'Gérer vos préférences',
      manageBody: 'Vous pouvez modifier vos choix à tout moment via le bouton ci-dessous.',
      openSettingsBtn: 'Ouvrir les préférences cookies',
    },
    legal: {
      title: 'Mentions Légales',
      updated: 'Dernière mise à jour : décembre 2026',
      ownerTitle: 'Identité de l’éditeur',
      ownerItems: [
        { label: 'Éditeur / Projet', value: 'Bastelar — Outils Web Éducatifs (bastelar.com)' },
        { label: 'Sous-domaine', value: 'https://logicmathcue.bastelar.com' },
        { label: 'Localisation', value: 'Madrid, Espagne (Union européenne)' },
        { label: 'E-mail de contact', value: 'contacto@bastelar.com' },
      ],
      termsTitle: 'Conditions et affiliation',
      termsParagraphs: [
        'L’accès au service est gratuit, éducatif et sans inscription.',
        'Le code et les contenus explicatifs appartiennent à Bastelar. En tant que Partenaire Amazon (bastelar-21) sur Amazon.es, le site perçoit une commission sur les achats éligibles.',
      ],
    },
    contact: {
      title: 'Contact',
      subtitle: 'Une question technique, une suggestion d’énigme ou une demande RGPD ? Écrivez-nous.',
      reasonsTitle: 'Sujets de contact',
      reasons: [
        'Support technique ou signalement de bug.',
        'Suggestions de défis mathématiques ou de traductions.',
        'Demandes relatives à la confidentialité et au RGPD.',
      ],
      directEmailLabel: 'E-mail direct :',
      formTitle: 'Envoyer un message',
      nameLabel: 'Nom',
      emailLabel: 'E-mail',
      topicLabel: 'Sujet',
      topics: ['Support technique', 'Suggestion de défi', 'Confidentialité / RGPD', 'Autre'],
      messageLabel: 'Message',
      messagePlaceholder: 'Décrivez votre demande…',
      sendMailto: 'Ouvrir dans votre messagerie (mailto)',
      copyMessage: 'Copier le message',
      copiedNotice: 'Message copié. Envoyez-le à contacto@bastelar.com.',
      validationError: 'Veuillez renseigner votre nom et votre message.',
    },
  },

  de: {
    navAbout: 'Über uns',
    navContact: 'Kontakt',
    backToGame: 'Zurück zu LogicMathCue',
    footerLinks: {
      about: 'Über uns',
      privacy: 'Datenschutz (AdSense)',
      cookies: 'Cookie-Richtlinie',
      legal: 'Impressum',
      contact: 'Kontakt',
      cookieSettings: 'Cookie-Einstellungen',
    },
    examplesHeading: 'Praxisbeispiele Schritt für Schritt',
    examples: [
      {
        title: 'Kopfrechnen — Binomischer Trick',
        problem: 'Berechne 26² − 22² im Kopf.',
        solution: 'Nutze (a − b)(a + b): (26 − 22) × (26 + 22) = 4 × 48 = 192.',
      },
      {
        title: 'Logikrätsel — Widersprüche erkennen',
        problem: 'Box A: „Nicht in A.“ Box B: „In C.“ Box C: „B lügt.“ Genau eine Aussage ist wahr.',
        solution: 'B und C widersprechen sich direkt; also ist A falsch und der Schlüssel liegt in Box A.',
      },
      {
        title: 'Mathe-Puzzle — Folge 2. Ordnung',
        problem: 'Setze fort: 4, 7, 13, 22, 34, ?',
        solution: 'Die Abstände sind +3, +6, +9, +12 (je +3). Als Nächstes +15 → 34 + 15 = 49.',
      },
    ],
    consent: {
      title: 'Datenschutz & Cookie-Einstellungen (DSGVO / TCF v2.2)',
      description:
        'LogicMathCue speichert Spielstände lokal. Mit Ihrer Einwilligung nutzen Google und Partner Cookies (u. a. DoubleClick) zur Anzeigenschaltung und -messung.',
      essentialLabel: 'Notwendige Speicherung',
      essentialDesc: 'Erforderlich für Sprache, Einwilligung und lokale Rekorde (localStorage).',
      adsLabel: 'Werbung & Personalisierung (Google AdSense / IAB TCF)',
      adsDesc: 'Ermöglicht Drittanbietern einschließlich Google die Auslieferung von Anzeigen.',
      acceptAll: 'Alle akzeptieren',
      rejectNonEssential: 'Nur notwendige',
      savePrefs: 'Auswahl speichern',
      customize: 'Anpassen',
      privacyLink: 'Datenschutz',
      cookiesLink: 'Cookies',
    },
    about: {
      title: 'Über LogicMathCue & Bastelar',
      subtitle: 'Unabhängige Lern- und Knobelwerkzeuge ohne Ablenkung oder Registrierungszwang.',
      paragraphs: [
        'LogicMathCue ist Teil von Bastelar (bastelar.com), einem unabhängigen Projekt für schnelle, bildungsorientierte Web-Anwendungen direkt im Browser.',
        'Unser Ziel ist ein alltagstaugliches Training für Kopfrechnen, logisches Denken und Mustererkennung mit klaren SVG-Schemata und direkten WhatsApp-Duellen.',
        'Alle Aufgabengeneratoren und Logikrätsel werden mathematisch geprüft und in 10 Sprachen gepflegt, sodass jede Frage eindeutig lösbar und verständlich erklärt ist.',
      ],
      methodologyTitle: 'Qualitätssicherung & Verifizierung',
      methodologyPoints: [
        'Deterministische Seeds garantieren identische Aufgaben über jeden ?c=-Link.',
        'Kopfrechen-Vorlagen prüfen Ganzzahligkeit und sinnvolle Antwortoptionen.',
        'Jede Aufgabe enthält einen Hinweis und eine nachvollziehbare Lösung.',
      ],
    },
    privacy: {
      title: 'Datenschutzerklärung',
      updated: 'Stand: Dezember 2026',
      intro:
        'Bei LogicMathCue (logicmathcue.bastelar.com), betrieben von Bastelar (bastelar.com), bleiben Ihre Spielstände und Notizen lokal in Ihrem Browser.',
      adsenseTitle: 'Google AdSense & Werbe-Cookies von Drittanbietern',
      adsenseParagraphs: [
        'Drittanbieter, einschließlich Google, verwenden Cookies, um Anzeigen auf Grundlage vorheriger Besuche eines Nutzers auf dieser Website oder anderen Websites zu schalten.',
        'Die Verwendung von Werbe-Cookies durch Google (wie dem DoubleClick-Cookie) ermöglicht es Google und seinen Partnern, Anzeigen auf Basis Ihrer Besuche auf logicmathcue.bastelar.com und anderen Websites anzuzeigen.',
        'Sie können personalisierte Werbung in den Google-Anzeigeneinstellungen (adssettings.google.com) deaktivieren oder Drittanbieter-Cookies über aboutads.info verwalten.',
      ],
      adsSettingsLabel: 'Google-Anzeigeneinstellungen (adssettings.google.com)',
      aboutAdsLabel: 'Widerspruch über AboutAds (aboutads.info)',
      localStorageTitle: 'Lokaler Speicher (localStorage)',
      localStorageBody:
        'Rekorde, Serien und Notizen liegen ausschließlich im localStorage Ihres Browsers und können jederzeit als JSON exportiert oder gelöscht werden.',
      rightsTitle: 'Ihre Rechte nach DSGVO',
      rightsBody: 'Für Auskunft, Berichtigung oder Löschung wenden Sie sich bitte an contacto@bastelar.com.',
    },
    cookies: {
      title: 'Cookie-Richtlinie',
      updated: 'Stand: Dezember 2026',
      intro: 'Übersicht über eingesetzte Cookies und lokalen Browserspeicher auf LogicMathCue.',
      tableHeaders: ['Name', 'Anbieter', 'Zweck', 'Speicherdauer'],
      rows: [
        ['logicmathcue_storage_v1', 'LogicMathCue (localStorage)', 'Lokale Bestwerte, Verlauf und Notizen.', 'Bis zur Löschung'],
        ['logicmathcue_lang_v1', 'LogicMathCue (localStorage)', 'Ausgewählte Sprache.', 'Bis zur Löschung'],
        ['logicmathcue_consent_v1', 'LogicMathCue (localStorage)', 'DSGVO-Einwilligungsstatus.', '12 Monate'],
        ['IDE / DSID / __gads', 'Google AdSense / DoubleClick', 'Anzeigenauslieferung und Messung.', 'Gemäß Google-Richtlinie'],
      ],
      manageTitle: 'Einwilligung verwalten',
      manageBody: 'Sie können Ihre Cookie-Einstellungen jederzeit über die Schaltfläche unten ändern.',
      openSettingsBtn: 'Cookie-Einstellungen öffnen',
    },
    legal: {
      title: 'Impressum / Rechtliche Hinweise',
      updated: 'Stand: Dezember 2026',
      ownerTitle: 'Verantwortliche Stelle',
      ownerItems: [
        { label: 'Betreiber', value: 'Bastelar — Web-Werkzeuge (bastelar.com)' },
        { label: 'Domain', value: 'https://logicmathcue.bastelar.com' },
        { label: 'Standort', value: 'Madrid, Spanien (Europäische Union)' },
        { label: 'Kontakt-E-Mail', value: 'contacto@bastelar.com' },
      ],
      termsTitle: 'Nutzungsbedingungen & Affiliate-Hinweis',
      termsParagraphs: [
        'Die Nutzung ist kostenlos und ohne Registrierung möglich.',
        'Als Amazon-Partner (bastelar-21) verdient LogicMathCue an qualifizierten Verkäufen über Amazon.es ohne Mehrkosten für Nutzer.',
      ],
    },
    contact: {
      title: 'Kontakt',
      subtitle: 'Fragen, Rätsel-Feedback oder Datenschutzanfragen? Schreiben Sie uns direkt.',
      reasonsTitle: 'Anliegen',
      reasons: [
        'Technischer Support oder Fehlerhinweise.',
        'Vorschläge für neue Aufgaben oder Übersetzungen.',
        'Datenschutz- und DSGVO-Anfragen.',
      ],
      directEmailLabel: 'Direkte E-Mail:',
      formTitle: 'Nachricht senden',
      nameLabel: 'Ihr Name',
      emailLabel: 'Ihre E-Mail',
      topicLabel: 'Thema',
      topics: ['Technischer Support', 'Aufgaben-Vorschlag', 'Datenschutz / DSGVO', 'Sonstiges'],
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Schreiben Sie Ihr Anliegen…',
      sendMailto: 'Im E-Mail-Programm öffnen (mailto)',
      copyMessage: 'Nachricht kopieren',
      copiedNotice: 'Kopiert. Bitte an contacto@bastelar.com senden.',
      validationError: 'Bitte Name und Nachricht angeben.',
    },
  },

  pt: {
    navAbout: 'Sobre nós',
    navContact: 'Contacto',
    backToGame: 'Voltar ao LogicMathCue',
    footerLinks: {
      about: 'Sobre nós',
      privacy: 'Privacidade (AdSense)',
      cookies: 'Política de Cookies',
      legal: 'Aviso Legal',
      contact: 'Contacto',
      cookieSettings: 'Gerir Cookies',
    },
    examplesHeading: 'Exemplos Práticos Passo a Passo',
    examples: [
      {
        title: 'Cálculo Mental — Diferença de quadrados',
        problem: 'Calcule 26² − 22² rapidamente de cabeça.',
        solution: 'Use (a − b)(a + b): (26 − 22) × (26 + 22) = 4 × 48 = 192.',
      },
      {
        title: 'Enigma Lógico — Contradições',
        problem: 'Caixa A: “Não está em A.” B: “Está em C.” C: “B mente.” Só uma é verdade.',
        solution: 'B e C contradizem-se, logo A é falsa e a chave está na Caixa A.',
      },
      {
        title: 'Desafio — Sequência de 2.ª ordem',
        problem: 'Complete: 4, 7, 13, 22, 34, ?',
        solution: 'Diferenças: +3, +6, +9, +12 (+3 por passo). Próxima: +15 → 34 + 15 = 49.',
      },
    ],
    consent: {
      title: 'Preferências de Privacidade e Cookies (RGPD / TCF v2.2)',
      description:
        'O LogicMathCue guarda pontuações e idioma localmente. Com o seu consentimento, a Google e parceiros usam cookies (como DoubleClick) para apresentar e medir anúncios.',
      essentialLabel: 'Armazenamento necessário',
      essentialDesc: 'Essencial para idioma, escolha de consentimento e recordes locais.',
      adsLabel: 'Publicidade e personalização (Google AdSense / IAB TCF)',
      adsDesc: 'Permite a fornecedores terceiros, incluindo a Google, exibir anúncios.',
      acceptAll: 'Aceitar todos',
      rejectNonEssential: 'Apenas essenciais',
      savePrefs: 'Guardar preferências',
      customize: 'Personalizar',
      privacyLink: 'Privacidade',
      cookiesLink: 'Cookies',
    },
    about: {
      title: 'Sobre o LogicMathCue e a Bastelar',
      subtitle: 'Ferramentas educativas independentes para treinar cálculo mental e raciocínio lógico.',
      paragraphs: [
        'O LogicMathCue integra o projeto Bastelar (bastelar.com), criado para oferecer utilitários web rápidos e desafios educativos 100% no navegador, sem registo obrigatório.',
        'O nosso propósito é tornar a prática diária de cálculo, dedução e padrões numéricos motivadora com diagramas SVG e links diretos de desafio no WhatsApp.',
        'Todos os enigmas e geradores são verificados matematicamente e traduzidos em 10 idiomas para garantir clareza e explicações passo a passo.',
      ],
      methodologyTitle: 'Verificação de conteúdos',
      methodologyPoints: [
        'Sementes deterministas (?c=) garantem exatamente as mesmas perguntas para ambos os jogadores.',
        'Os cálculos validam divisões exatas e opções plausíveis.',
        'Cada desafio inclui dica opcional e explicação clara.',
      ],
    },
    privacy: {
      title: 'Política de Privacidade',
      updated: 'Última atualização: dezembro de 2026',
      intro:
        'No LogicMathCue (logicmathcue.bastelar.com), operado pela Bastelar (bastelar.com), respeitamos a sua privacidade. Pontuações e notas permanecem localmente no navegador.',
      adsenseTitle: 'Cláusula Google AdSense e cookies de terceiros',
      adsenseParagraphs: [
        'Fornecedores terceiros, incluindo a Google, utilizam cookies para apresentar anúncios com base nas visitas anteriores de um utilizador a este site ou a outros sites na Internet.',
        'A utilização de cookies de publicidade pela Google (como o cookie DoubleClick) permite-lhe e aos seus parceiros apresentar anúncios com base nas visitas ao logicmathcue.bastelar.com e a outros sites.',
        'Pode desativar a publicidade personalizada nas Definições de Anúncios da Google (adssettings.google.com) ou gerir cookies de terceiros em aboutads.info.',
      ],
      adsSettingsLabel: 'Definições de Anúncios Google (adssettings.google.com)',
      aboutAdsLabel: 'Gerir em AboutAds (aboutads.info)',
      localStorageTitle: 'Armazenamento local (localStorage)',
      localStorageBody:
        'Recordes, histórico e notas são guardados apenas no localStorage do navegador, com exportação JSON e eliminação a qualquer momento.',
      rightsTitle: 'Direitos RGPD',
      rightsBody: 'Para pedidos de acesso, retificação ou eliminação, contacte contacto@bastelar.com.',
    },
    cookies: {
      title: 'Política de Cookies',
      updated: 'Última atualização: dezembro de 2026',
      intro: 'Detalhes sobre os cookies e armazenamento local utilizados pelo LogicMathCue.',
      tableHeaders: ['Nome', 'Fornecedor', 'Finalidade', 'Duração'],
      rows: [
        ['logicmathcue_storage_v1', 'LogicMathCue (localStorage)', 'Recordes, histórico e notas.', 'Até ser limpo'],
        ['logicmathcue_lang_v1', 'LogicMathCue (localStorage)', 'Idioma selecionado.', 'Até ser limpo'],
        ['logicmathcue_consent_v1', 'LogicMathCue (localStorage)', 'Consentimento RGPD.', '12 meses'],
        ['IDE / DSID / __gads', 'Google AdSense / DoubleClick', 'Apresentação e medição de anúncios.', 'Conforme política Google'],
      ],
      manageTitle: 'Gerir consentimento',
      manageBody: 'Pode alterar as suas preferências a qualquer momento abaixo.',
      openSettingsBtn: 'Abrir Definições de Cookies',
    },
    legal: {
      title: 'Aviso Legal',
      updated: 'Última atualização: dezembro de 2026',
      ownerTitle: 'Identidade do responsável',
      ownerItems: [
        { label: 'Responsável / Projeto', value: 'Bastelar — Utilidades Web Educativas (bastelar.com)' },
        { label: 'Subdomínio', value: 'https://logicmathcue.bastelar.com' },
        { label: 'Localização', value: 'Madrid, Espanha (União Europeia)' },
        { label: 'E-mail de contacto', value: 'contacto@bastelar.com' },
      ],
      termsTitle: 'Termos e divulgação de afiliados',
      termsParagraphs: [
        'O uso do LogicMathCue é gratuito e educativo, sem necessidade de registo.',
        'Como Associado da Amazon (bastelar-21) na Amazon.es, o site recebe comissões por compras qualificadas sem custo extra.',
      ],
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Dúvidas técnicas, sugestões ou questões de privacidade? Escreva-nos diretamente.',
      reasonsTitle: 'Como podemos ajudar',
      reasons: [
        'Suporte técnico ou comunicação de erros.',
        'Sugestões de novos desafios ou traduções.',
        'Pedidos ao abrigo do RGPD e avisos legais.',
      ],
      directEmailLabel: 'E-mail direto:',
      formTitle: 'Enviar mensagem',
      nameLabel: 'Nome',
      emailLabel: 'E-mail',
      topicLabel: 'Assunto',
      topics: ['Suporte técnico', 'Sugestão de desafio', 'Privacidade / RGPD', 'Outro'],
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Escreva a sua mensagem…',
      sendMailto: 'Abrir no cliente de e-mail (mailto)',
      copyMessage: 'Copiar mensagem',
      copiedNotice: 'Copiado. Envie para contacto@bastelar.com.',
      validationError: 'Indique o seu nome e mensagem.',
    },
  },

  ar: {
    navAbout: 'من نحن',
    navContact: 'اتصل بنا',
    backToGame: 'العودة إلى LogicMathCue',
    footerLinks: {
      about: 'من نحن',
      privacy: 'الخصوصية (AdSense)',
      cookies: 'ملفات تعريف الارتباط',
      legal: 'إشعار قانوني',
      contact: 'اتصل بنا',
      cookieSettings: 'إعدادات الكوكيز',
    },
    examplesHeading: 'أمثلة عملية محلولة خطوة بخطوة',
    examples: [
      {
        title: 'حساب ذهني — الفرق بين مربعين',
        problem: 'احسب 26² − 22² ذهنياً دون تربيع كل عدد.',
        solution: 'طبق (a − b)(a + b): (26 − 22) × (26 + 22) = 4 × 48 = 192.',
      },
      {
        title: 'لغز منطقي — كشف التناقض',
        problem: 'A: ليس في A. B: في C. C: B يكذب. عبارة واحدة فقط صادقة.',
        solution: 'B و C متناقضان، لذا A كاذبة حتماً والمفتاح في الصندوق A.',
      },
      {
        title: 'لغز رياضي — متتالية من الدرجة الثانية',
        problem: 'أكمل المتتالية: 4, 7, 13, 22, 34, ?',
        solution: 'الفروق هي +3، +6، +9، +12 (تزيد بمقدار +3). التالي +15 ← 34 + 15 = 49.',
      },
    ],
    consent: {
      title: 'تفضيلات الخصوصية وملفات تعريف الارتباط (GDPR / TCF v2.2)',
      description:
        'يحفظ LogicMathCue نتائجك ولغتك محلياً. بموافقتك، تستخدم Google وشركاؤها ملفات تعريف الارتباط (مثل DoubleClick) لعرض الإعلانات وقياسها.',
      essentialLabel: 'التخزين الضروري',
      essentialDesc: 'مطلوب لحفظ اللغة وتفضيل الموافقة والنتائج المحلية.',
      adsLabel: 'الإعلانات والتخصيص (Google AdSense / IAB TCF)',
      adsDesc: 'يتيح لمزودين خارجيين مثل Google عرض إعلانات مخصصة أو غير مخصصة.',
      acceptAll: 'قبول الكل',
      rejectNonEssential: 'الضرورية فقط',
      savePrefs: 'حفظ التفضيلات',
      customize: 'تخصيص',
      privacyLink: 'الخصوصية',
      cookiesLink: 'ملفات تعريف الارتباط',
    },
    about: {
      title: 'من نحن — LogicMathCue و Bastelar',
      subtitle: 'أدوات تعليمية مستقلة لتدريب الحساب الذهني والمنطق بدون تشتيت.',
      paragraphs: [
        'LogicMathCue جزء من مشروع Bastelar (bastelar.com)، المصمم لتقديم أدوات ويب تعليمية سريعة تعمل داخل المتصفح دون تسجيل.',
        'هدفنا جعل التدريب اليومي على الحساب الذهني والاستنتاج المنطقي ممتعاً عبر مخططات SVG وتحديات واتساب الحتمية.',
        'تتم مراجعة جميع المسائل والألغاز رياضياً وترجمتها إلى 10 لغات لضمان حل واحد واضح وشرح دقيق.',
      ],
      methodologyTitle: 'منهجية التحقق من الجودة',
      methodologyPoints: [
        'البذور الحتمية (?c=) تضمن تطابق الأسئلة تماماً بين المتنافسين.',
        'يتم التحقق من قابلية القسمة الصحيحة وخيارات التشتيت المنطقية.',
        'كل لغز يتضمن تلميحاً اختيارياً وشرحاً رياضياً موجزاً.',
      ],
    },
    privacy: {
      title: 'سياسة الخصوصية',
      updated: 'آخر تحديث: ديسمبر 2026',
      intro: 'في LogicMathCue (logicmathcue.bastelar.com) التابع لـ Bastelar (bastelar.com)، تعمل بيانات اللعب محلياً في متصفحك.',
      adsenseTitle: 'بنود Google AdSense وملفات تعريف ارتباط الطرف الثالث',
      adsenseParagraphs: [
        'تستخدم الجهات الخارجية، بما في ذلك Google، ملفات تعريف الارتباط لعرض الإعلانات بناءً على زيارات المستخدم السابقة لهذا الموقع أو لمواقع أخرى.',
        'يمكّن استخدام Google لملفات تعريف ارتباط الإعلانات (مثل ملف DoubleClick) شركة Google وشركاءها من عرض إعلانات استناداً إلى زياراتك لموقع logicmathcue.bastelar.com وغيره.',
        'يمكنك تعطيل الإعلانات المخصصة عبر إعدادات إعلانات Google (adssettings.google.com) أو عبر aboutads.info.',
      ],
      adsSettingsLabel: 'إعدادات إعلانات Google (adssettings.google.com)',
      aboutAdsLabel: 'إدارة ملفات الطرف الثالث (aboutads.info)',
      localStorageTitle: 'التخزين المحلي',
      localStorageBody: 'تُحفظ النتائج والملاحظات حصرياً في localStorage ويمكن تصديرها أو مسحها في أي وقت.',
      rightsTitle: 'حقوق حماية البيانات (GDPR)',
      rightsBody: 'لممارسة حقوق الوصول أو الحذف تواصل معنا عبر contacto@bastelar.com.',
    },
    cookies: {
      title: 'سياسة ملفات تعريف الارتباط',
      updated: 'آخر تحديث: ديسمبر 2026',
      intro: 'تفاصيل ملفات تعريف الارتباط والتخزين المحلي المستخدمة في LogicMathCue.',
      tableHeaders: ['الاسم', 'المزود', 'الغرض', 'المدة'],
      rows: [
        ['logicmathcue_storage_v1', 'LogicMathCue (localStorage)', 'حفظ السجلات والملاحظات محلياً.', 'حتى الحذف'],
        ['logicmathcue_lang_v1', 'LogicMathCue (localStorage)', 'حفظ اللغة المختارة.', 'حتى الحذف'],
        ['logicmathcue_consent_v1', 'LogicMathCue (localStorage)', 'حفظ موافقة GDPR.', '12 شهراً'],
        ['IDE / DSID / __gads', 'Google AdSense / DoubleClick', 'عرض الإعلانات وقياسها.', 'وفق سياسة Google'],
      ],
      manageTitle: 'إدارة التفضيلات',
      manageBody: 'يمكنك تعديل خياراتك في أي وقت من الزر أدناه.',
      openSettingsBtn: 'فتح إعدادات الكوكيز',
    },
    legal: {
      title: 'إشعار قانوني',
      updated: 'آخر تحديث: ديسمبر 2026',
      ownerTitle: 'هوية المسؤول',
      ownerItems: [
        { label: 'الناشر', value: 'Bastelar — أدوات ويب تعليمية (bastelar.com)' },
        { label: 'النطاق الفرعي', value: 'https://logicmathcue.bastelar.com' },
        { label: 'الموقع', value: 'مدريد، إسبانيا (الاتحاد الأوروبي)' },
        { label: 'البريد الإلكتروني', value: 'contacto@bastelar.com' },
      ],
      termsTitle: 'الشروط وإفصاح الشراكة',
      termsParagraphs: [
        'الاستخدام مجاني وتعليمي دون الحاجة للتسجيل.',
        'بصفتنا شريكاً في برنامج أمازون (bastelar-21) على Amazon.es، قد نحصل على عمولة من المشتريات المؤهلة دون تكلفة إضافية.',
      ],
    },
    contact: {
      title: 'اتصل بنا',
      subtitle: 'هل لديك استفسار تقني أو اقتراح أو طلب خصوصية؟ تواصل معنا مباشرة.',
      reasonsTitle: 'مجالات التواصل',
      reasons: ['الدعم الفني.', 'اقتراحات الألغاز أو الترجمة.', 'طلبات الخصوصية وحقوق GDPR.'],
      directEmailLabel: 'البريد المباشر:',
      formTitle: 'إرسال رسالة',
      nameLabel: 'الاسم',
      emailLabel: 'البريد الإلكتروني',
      topicLabel: 'الموضوع',
      topics: ['دعم فني', 'اقتراح لغز', 'الخصوصية / GDPR', 'أخرى'],
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب رسالتك هنا…',
      sendMailto: 'فتح في تطبيق البريد (mailto)',
      copyMessage: 'نسخ الرسالة',
      copiedNotice: 'تم النسخ. أرسلها إلى contacto@bastelar.com.',
      validationError: 'يرجى إدخال الاسم والرسالة.',
    },
  },

  hi: {
    navAbout: 'हमारे बारे में',
    navContact: 'संपर्क',
    backToGame: 'LogicMathCue पर वापस जाएँ',
    footerLinks: {
      about: 'हमारे बारे में',
      privacy: 'गोपनीयता (AdSense)',
      cookies: 'कुकी नीति',
      legal: 'कानूनी सूचना',
      contact: 'संपर्क करें',
      cookieSettings: 'कुकी प्राथमिकताएँ',
    },
    examplesHeading: 'चरण-दर-चरण हल किए गए उदाहरण',
    examples: [
      {
        title: 'मानसिक गणित — वर्गों का अंतर',
        problem: 'बिना वर्ग निकाले 26² − 22² हल करें।',
        solution: '(a − b)(a + b) लगाएँ: (26 − 22) × (26 + 22) = 4 × 48 = 192।',
      },
      {
        title: 'तर्क पहेली — विरोधाभास पहचानना',
        problem: 'A: “A में नहीं।” B: “C में है।” C: “B झूठ बोल रहा है।” केवल एक सत्य है।',
        solution: 'B और C विपरीत हैं, इसलिए A असत्य है और चाबी डिब्बा A में है।',
      },
      {
        title: 'गणित पहेली — द्वितीय-क्रम अनुक्रम',
        problem: 'अनुक्रम पूरा करें: 4, 7, 13, 22, 34, ?',
        solution: 'अंतर +3, +6, +9, +12 है। अगला अंतर +15 → 34 + 15 = 49।',
      },
    ],
    consent: {
      title: 'गोपनीयता और कुकी प्राथमिकताएँ (GDPR / TCF v2.2)',
      description:
        'LogicMathCue आपके स्कोर स्थानीय रूप से सहेजता है। आपकी सहमति से Google और भागीदार विज्ञापन दिखाने के लिए कुकीज़ (जैसे DoubleClick) का उपयोग करते हैं।',
      essentialLabel: 'आवश्यक संग्रहण',
      essentialDesc: 'भाषा, सहमति और स्थानीय रिकॉर्ड (localStorage) के लिए आवश्यक।',
      adsLabel: 'विज्ञापन और वैयक्तिकरण (Google AdSense / IAB TCF)',
      adsDesc: 'Google सहित तृतीय-पक्ष विक्रेताओं को विज्ञापन दिखाने की अनुमति देता है।',
      acceptAll: 'सभी स्वीकार करें',
      rejectNonEssential: 'केवल आवश्यक',
      savePrefs: 'प्राथमिकताएँ सहेजें',
      customize: 'अनुकूलित करें',
      privacyLink: 'गोपनीयता',
      cookiesLink: 'कुकी नीति',
    },
    about: {
      title: 'LogicMathCue और Bastelar के बारे में',
      subtitle: 'बिना ध्यान भटकाए मानसिक गणित और तर्क अभ्यास के लिए स्वतंत्र शैक्षिक उपकरण।',
      paragraphs: [
        'LogicMathCue, Bastelar (bastelar.com) प्रोजेक्ट का हिस्सा है, जिसे बिना पंजीकरण सीधे ब्राउज़र में चलने वाले उपयोगी शैक्षिक वेब टूल प्रदान करने के लिए बनाया गया है।',
        'हमारा उद्देश्य SVG आरेखों और WhatsApp चैलेंज लिंक के माध्यम से दैनिक अंकगणित और तार्किक सोच को रोचक बनाना है।',
        'सभी प्रश्न जनरेटर और पहेलियाँ गणितीय रूप से सत्यापित हैं और 10 भाषाओं में स्पष्ट व्याख्या के साथ उपलब्ध हैं।',
      ],
      methodologyTitle: 'गुणवत्ता और सत्यापन',
      methodologyPoints: [
        'निर्धारक सीड (?c=) दोनों खिलाड़ियों को ठीक एक जैसे प्रश्न देते हैं।',
        'सभी गणित टेम्पलेट पूर्णांक विभाज्यता की जाँच करते हैं।',
        'प्रत्येक पहेली में संकेत और स्पष्ट व्याख्या शामिल है।',
      ],
    },
    privacy: {
      title: 'गोपनीयता नीति',
      updated: 'अंतिम अद्यतन: दिसंबर 2026',
      intro: 'LogicMathCue (logicmathcue.bastelar.com), Bastelar (bastelar.com) द्वारा संचालित, आपकी गोपनीयता का सम्मान करता है।',
      adsenseTitle: 'Google AdSense और तृतीय-पक्ष कुकीज़',
      adsenseParagraphs: [
        'Google सहित तृतीय-पक्ष विक्रेता आपकी पिछली वेबसाइट विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ का उपयोग करते हैं।',
        'Google द्वारा विज्ञापन कुकीज़ (DoubleClick सहित) का उपयोग logicmathcue.bastelar.com और अन्य साइटों के आधार पर विज्ञापन प्रदर्शित करने में सक्षम बनाता है।',
        'आप Google विज्ञापन सेटिंग्स (adssettings.google.com) या aboutads.info पर जाकर वैयक्तिकृत विज्ञापन बंद कर सकते हैं।',
      ],
      adsSettingsLabel: 'Google विज्ञापन सेटिंग्स (adssettings.google.com)',
      aboutAdsLabel: 'AboutAds विकल्प (aboutads.info)',
      localStorageTitle: 'स्थानीय संग्रहण (localStorage)',
      localStorageBody: 'आपके रिकॉर्ड और नोट्स केवल ब्राउज़र में रहते हैं और कभी भी हटाए जा सकते हैं।',
      rightsTitle: 'GDPR अधिकार',
      rightsBody: 'किसी भी गोपनीयता अनुरोध के लिए contacto@bastelar.com पर संपर्क करें।',
    },
    cookies: {
      title: 'कुकी नीति',
      updated: 'अंतिम अद्यतन: दिसंबर 2026',
      intro: 'LogicMathCue में उपयोग की जाने वाली कुकीज़ और स्थानीय स्टोरेज का विवरण।',
      tableHeaders: ['नाम', 'प्रदाता', 'उद्देश्य', 'अवधि'],
      rows: [
        ['logicmathcue_storage_v1', 'LogicMathCue (localStorage)', 'स्थानीय स्कोर और नोट्स।', 'हटाने तक'],
        ['logicmathcue_lang_v1', 'LogicMathCue (localStorage)', 'चयनित भाषा।', 'हटाने तक'],
        ['logicmathcue_consent_v1', 'LogicMathCue (localStorage)', 'GDPR सहमति स्थिति।', '12 माह'],
        ['IDE / DSID / __gads', 'Google AdSense / DoubleClick', 'विज्ञापन मापन और प्रदर्शन।', 'Google नीति के अनुसार'],
      ],
      manageTitle: 'सहमति प्रबंधित करें',
      manageBody: 'नीचे दिए बटन से कभी भी अपनी प्राथमिकता बदलें।',
      openSettingsBtn: 'कुकी प्राथमिकताएँ खोलें',
    },
    legal: {
      title: 'कानूनी सूचना',
      updated: 'अंतिम अद्यतन: दिसंबर 2026',
      ownerTitle: 'प्रकाशक पहचान',
      ownerItems: [
        { label: 'प्रकाशक', value: 'Bastelar — वेब उपयोगिताएँ (bastelar.com)' },
        { label: 'सबडोमेन', value: 'https://logicmathcue.bastelar.com' },
        { label: 'स्थान', value: 'मैड्रिड, स्पेन (यूरोपीय संघ)' },
        { label: 'ईमेल', value: 'contacto@bastelar.com' },
      ],
      termsTitle: 'शर्तें और संबद्ध प्रकटीकरण',
      termsParagraphs: [
        'यह सेवा निःशुल्क और शैक्षिक उपयोग के लिए है।',
        'Amazon एसोसिएट (bastelar-21) के रूप में Amazon.es से योग्य खरीदारी पर बिना अतिरिक्त लागत कमीशन प्राप्त हो सकता है।',
      ],
    },
    contact: {
      title: 'संपर्क करें',
      subtitle: 'तकनीकी सहायता, पहेली सुझाव या गोपनीयता अनुरोध के लिए संपर्क करें।',
      reasonsTitle: 'संपर्क के विषय',
      reasons: ['तकनीकी सहायता।', 'नए प्रश्न या अनुवाद सुझाव।', 'गोपनीयता और GDPR अधिकार।'],
      directEmailLabel: 'सीधा ईमेल:',
      formTitle: 'संदेश भेजें',
      nameLabel: 'नाम',
      emailLabel: 'ईमेल',
      topicLabel: 'विषय',
      topics: ['तकनीकी सहायता', 'पहेली सुझाव', 'गोपनीयता / GDPR', 'अन्य'],
      messageLabel: 'संदेश',
      messagePlaceholder: 'अपना संदेश लिखें…',
      sendMailto: 'ईमेल ऐप में खोलें (mailto)',
      copyMessage: 'संदेश कॉपी करें',
      copiedNotice: 'कॉपी हो गया। contacto@bastelar.com पर भेजें।',
      validationError: 'कृपया नाम और संदेश दर्ज करें।',
    },
  },

  ru: {
    navAbout: 'О проекте',
    navContact: 'Контакты',
    backToGame: 'Вернуться к LogicMathCue',
    footerLinks: {
      about: 'О нас',
      privacy: 'Конфиденциальность (AdSense)',
      cookies: 'Политика Cookies',
      legal: 'Правовая информация',
      contact: 'Контакты',
      cookieSettings: 'Настройки Cookies',
    },
    examplesHeading: 'Практические примеры с пошаговым разбором',
    examples: [
      {
        title: 'Устный счёт — Разность квадратов',
        problem: 'Вычислите 26² − 22² в уме.',
        solution: 'Примените (a − b)(a + b): (26 − 22) × (26 + 22) = 4 × 48 = 192.',
      },
      {
        title: 'Логика — Поиск противоречия',
        problem: 'A: «Не в A». B: «В C». C: «B лжёт». Правдиво только одно.',
        solution: 'B и C противоречат друг другу, значит A ложно и ключ в шкатулке A.',
      },
      {
        title: 'Головоломка — Ряд 2-го порядка',
        problem: 'Продолжите: 4, 7, 13, 22, 34, ?',
        solution: 'Разности +3, +6, +9, +12 (+3 каждый шаг). Далее +15 → 34 + 15 = 49.',
      },
    ],
    consent: {
      title: 'Настройки конфиденциальности и Cookies (GDPR / TCF v2.2)',
      description:
        'LogicMathCue хранит рекорды локально. С вашего согласия Google и партнёры используют файлы cookie (включая DoubleClick) для показа и оценки рекламы.',
      essentialLabel: 'Обязательное хранилище',
      essentialDesc: 'Необходимо для языка, согласия и локальных рекордов (localStorage).',
      adsLabel: 'Реклама и персонализация (Google AdSense / IAB TCF)',
      adsDesc: 'Позволяет сторонним поставщикам, включая Google, показывать объявления.',
      acceptAll: 'Принять все',
      rejectNonEssential: 'Только обязательные',
      savePrefs: 'Сохранить выбор',
      customize: 'Настроить',
      privacyLink: 'Конфиденциальность',
      cookiesLink: 'Cookies',
    },
    about: {
      title: 'О проекте LogicMathCue и Bastelar',
      subtitle: 'Независимые образовательные веб-инструменты для тренировки ума без лишнего шума.',
      paragraphs: [
        'LogicMathCue входит в проект Bastelar (bastelar.com) — коллекцию быстрых образовательных инструментов, работающих прямо в браузере без регистрации.',
        'Мы объединяем устный счёт, логику и числовые ряды со схемами SVG и соревновательными ссылками для WhatsApp.',
        'Все задачи математически проверены и переведены на 10 языков с пошаговыми пояснениями.',
      ],
      methodologyTitle: 'Как мы проверяем качество',
      methodologyPoints: [
        'Детерминированные сиды (?c=) дают обоим игрокам одинаковый набор заданий.',
        'Шаблоны проверяют целочисленность и корректность вариантов ответа.',
        'Каждая задача снабжена подсказкой и точным объяснением.',
      ],
    },
    privacy: {
      title: 'Политика конфиденциальности',
      updated: 'Обновлено: декабрь 2026',
      intro: 'LogicMathCue (logicmathcue.bastelar.com), проект Bastelar (bastelar.com), хранит игровые данные локально в вашем браузере.',
      adsenseTitle: 'Положение о Google AdSense и сторонних файлах cookie',
      adsenseParagraphs: [
        'Сторонние поставщики, включая Google, используют файлы cookie для показа объявлений с учётом предыдущих посещений пользователем этого или других сайтов.',
        'Использование Google рекламных cookie (включая DoubleClick) позволяет показывать релевантные объявления на основе посещений logicmathcue.bastelar.com и других ресурсов.',
        'Отключить персонализированную рекламу можно в настройках Google (adssettings.google.com) или на сайте aboutads.info.',
      ],
      adsSettingsLabel: 'Настройки рекламы Google (adssettings.google.com)',
      aboutAdsLabel: 'Управление через AboutAds (aboutads.info)',
      localStorageTitle: 'Локальное хранилище (localStorage)',
      localStorageBody: 'Рекорды и заметки хранятся только в localStorage браузера и легко экспортируются или удаляются.',
      rightsTitle: 'Права по GDPR',
      rightsBody: 'По вопросам конфиденциальности пишите на contacto@bastelar.com.',
    },
    cookies: {
      title: 'Политика использования Cookies',
      updated: 'Обновлено: декабрь 2026',
      intro: 'Сведения о cookie и локальном хранилище LogicMathCue.',
      tableHeaders: ['Имя', 'Поставщик', 'Назначение', 'Срок'],
      rows: [
        ['logicmathcue_storage_v1', 'LogicMathCue (localStorage)', 'Локальные рекорды и заметки.', 'До удаления'],
        ['logicmathcue_lang_v1', 'LogicMathCue (localStorage)', 'Выбранный язык.', 'До удаления'],
        ['logicmathcue_consent_v1', 'LogicMathCue (localStorage)', 'Согласие GDPR.', '12 месяцев'],
        ['IDE / DSID / __gads', 'Google AdSense / DoubleClick', 'Показ и измерение рекламы.', 'По правилам Google'],
      ],
      manageTitle: 'Управление согласием',
      manageBody: 'Вы можете изменить выбор в любое время кнопкой ниже.',
      openSettingsBtn: 'Открыть настройки Cookies',
    },
    legal: {
      title: 'Правовая информация',
      updated: 'Обновлено: декабрь 2026',
      ownerTitle: 'Сведения об издателе',
      ownerItems: [
        { label: 'Издатель', value: 'Bastelar — Веб-инструменты (bastelar.com)' },
        { label: 'Поддомен', value: 'https://logicmathcue.bastelar.com' },
        { label: 'Местонахождение', value: 'Мадрид, Испания (ЕС)' },
        { label: 'Контактный e-mail', value: 'contacto@bastelar.com' },
      ],
      termsTitle: 'Условия и партнёрское уведомление',
      termsParagraphs: [
        'Сервис бесплатен и предназначен для обучения и дружеских соревнований без регистрации.',
        'Как участник партнёрской программы Amazon (bastelar-21) на Amazon.es, проект получает комиссию с подходящих покупок без доплат для пользователя.',
      ],
    },
    contact: {
      title: 'Контакты',
      subtitle: 'Вопросы по работе сайта, идеи задач или запросы по конфиденциальности — напишите нам.',
      reasonsTitle: 'По каким вопросам обращаться',
      reasons: ['Техническая поддержка.', 'Предложения задач и переводов.', 'Права конфиденциальности (GDPR).'],
      directEmailLabel: 'Прямой e-mail:',
      formTitle: 'Отправить сообщение',
      nameLabel: 'Имя',
      emailLabel: 'E-mail',
      topicLabel: 'Тема',
      topics: ['Техподдержка', 'Идея задачи', 'Конфиденциальность / GDPR', 'Другое'],
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Опишите ваш вопрос…',
      sendMailto: 'Открыть в почтовом клиенте (mailto)',
      copyMessage: 'Копировать текст',
      copiedNotice: 'Скопировано. Отправьте на contacto@bastelar.com.',
      validationError: 'Укажите имя и текст сообщения.',
    },
  },

  zh: {
    navAbout: '关于我们',
    navContact: '联系我们',
    backToGame: '返回 LogicMathCue',
    footerLinks: {
      about: '关于我们',
      privacy: '隐私政策 (AdSense)',
      cookies: 'Cookie 政策',
      legal: '法律声明',
      contact: '联系我们',
      cookieSettings: 'Cookie 设置',
    },
    examplesHeading: '分步实战例题解析',
    examples: [
      {
        title: '心算 — 平方差巧算',
        problem: '不用分别平方，心算 26² − 22²。',
        solution: '利用 (a − b)(a + b)：(26 − 22) × (26 + 22) = 4 × 48 = 192。',
      },
      {
        title: '逻辑谜题 — 寻找矛盾',
        problem: 'A：“不在A。” B：“在C。” C：“B在说谎。” 仅一句为真。',
        solution: 'B 与 C 互相矛盾，故 A 必假，钥匙在 A 盒。',
      },
      {
        title: '数学谜题 — 二阶数列',
        problem: '补全数列：4, 7, 13, 22, 34, ?',
        solution: '相邻差为 +3、+6、+9、+12，下一步加 +15 → 34 + 15 = 49。',
      },
    ],
    consent: {
      title: '隐私与 Cookie 偏好 (GDPR / TCF v2.2)',
      description:
        'LogicMathCue 在本地保存您的战绩和语言。经您同意后，Google 及第三方广告合作伙伴会使用 Cookie（例如 DoubleClick）展示和衡量广告。',
      essentialLabel: '必要存储',
      essentialDesc: '用于保存语言选择、隐私同意状态与本地成绩记录。',
      adsLabel: '广告与个性化 (Google AdSense / IAB TCF)',
      adsDesc: '允许 Google 等第三方供应商展示个性化或非个性化广告。',
      acceptAll: '全部接受',
      rejectNonEssential: '仅保留必要项',
      savePrefs: '保存偏好',
      customize: '自定义设置',
      privacyLink: '隐私政策',
      cookiesLink: 'Cookie 政策',
    },
    about: {
      title: '关于 LogicMathCue 与 Bastelar',
      subtitle: '专注清晰度、准确性与友好竞技的独立益智教育工具。',
      paragraphs: [
        'LogicMathCue 隶属于 Bastelar 网络工具项目（bastelar.com），旨在提供无需注册、纯浏览器本地运行的优质益智与效率工具。',
        '我们将随机心算生成、逻辑推理题库与静态 SVG 图示结合，并通过 WhatsApp 确定性链接让朋友同场竞技。',
        '所有题目均经过数学验证并支持 10 种语言，确保唯一确定答案与清晰分步解析。',
      ],
      methodologyTitle: '内容验证原则',
      methodologyPoints: [
        '确定性随机种子 (?c=) 保证对战双方题目完全一致。',
        '算术模板严格校验整数结果与干扰项合理性。',
        '每道题目均提供可选提示与解题证明。',
      ],
    },
    privacy: {
      title: '隐私政策',
      updated: '最后更新：2026年12月',
      intro: 'LogicMathCue (logicmathcue.bastelar.com) 由 Bastelar (bastelar.com) 运营，成绩和笔记完全保存在您的本地浏览器中。',
      adsenseTitle: 'Google AdSense 与第三方广告 Cookie 条款',
      adsenseParagraphs: [
        '包括 Google 在内的第三方供应商会使用 Cookie，根据用户之前对本网站或其他网站的访问记录展示广告。',
        'Google 使用广告 Cookie（包括 DoubleClick Cookie），使其及合作伙伴能够根据用户对 logicmathcue.bastelar.com 及其他网站的访问情况投放广告。',
        '您可随时访问 Google 广告设置 (adssettings.google.com) 关闭个性化广告，或访问 aboutads.info 管理第三方广告 Cookie。',
      ],
      adsSettingsLabel: '管理 Google 广告设置 (adssettings.google.com)',
      aboutAdsLabel: '通过 AboutAds 选择退出 (aboutads.info)',
      localStorageTitle: '本地浏览器存储 (localStorage)',
      localStorageBody: '最高分、连胜、历史和笔记仅存于 localStorage，您可随时导出 JSON 或清除。',
      rightsTitle: 'GDPR 数据权利',
      rightsBody: '如有隐私访问、更正或删除请求，请联系 contacto@bastelar.com。',
    },
    cookies: {
      title: 'Cookie 政策',
      updated: '最后更新：2026年12月',
      intro: '说明 LogicMathCue 使用的 Cookie 与本地存储项目及控制方法。',
      tableHeaders: ['名称', '提供方', '用途', '期限'],
      rows: [
        ['logicmathcue_storage_v1', 'LogicMathCue (localStorage)', '本地战绩、历史与笔记。', '直至用户清除'],
        ['logicmathcue_lang_v1', 'LogicMathCue (localStorage)', '界面语言记忆。', '直至用户清除'],
        ['logicmathcue_consent_v1', 'LogicMathCue (localStorage)', 'GDPR 同意偏好。', '12 个月'],
        ['IDE / DSID / __gads', 'Google AdSense / DoubleClick', '广告展示与效果衡量。', '遵循 Google 政策'],
      ],
      manageTitle: '管理您的同意偏好',
      manageBody: '您可随时点击下方按钮重新调整授权。',
      openSettingsBtn: '打开 Cookie 设置',
    },
    legal: {
      title: '法律声明',
      updated: '最后更新：2026年12月',
      ownerTitle: '运营主体信息',
      ownerItems: [
        { label: '运营方', value: 'Bastelar — 教育网络工具 (bastelar.com)' },
        { label: '子域名', value: 'https://logicmathcue.bastelar.com' },
        { label: '所在地', value: '西班牙马德里（欧盟）' },
        { label: '联系邮箱', value: 'contacto@bastelar.com' },
      ],
      termsTitle: '使用条款与联盟声明',
      termsParagraphs: [
        '本服务免费向公众开放用于脑力训练，无需注册。',
        '作为 Amazon 联盟伙伴 (bastelar-21)，本站通过 Amazon.es 合规链接获得佣金，不增加用户额外费用。',
      ],
    },
    contact: {
      title: '联系我们',
      subtitle: '如有技术反馈、题目建议或隐私权利请求，欢迎直接联系。',
      reasonsTitle: '适用联系事项',
      reasons: ['技术支持与兼容性反馈。', '新谜题或翻译改进建议。', 'GDPR 隐私权利及法律事务。'],
      directEmailLabel: '直接邮箱：',
      formTitle: '发送消息',
      nameLabel: '姓名',
      emailLabel: '邮箱',
      topicLabel: '主题',
      topics: ['技术支持', '谜题建议', '隐私 / GDPR', '其他'],
      messageLabel: '内容',
      messagePlaceholder: '请输入您的留言…',
      sendMailto: '使用邮件客户端发送 (mailto)',
      copyMessage: '复制消息内容',
      copiedNotice: '已复制，请发送至 contacto@bastelar.com。',
      validationError: '请填写姓名和留言内容。',
    },
  },

  ja: {
    navAbout: '運営者情報',
    navContact: 'お問い合わせ',
    backToGame: 'LogicMathCue に戻る',
    footerLinks: {
      about: '運営者情報',
      privacy: 'プライバシー (AdSense)',
      cookies: 'Cookie ポリシー',
      legal: '法的表記',
      contact: 'お問い合わせ',
      cookieSettings: 'Cookie 設定',
    },
    examplesHeading: 'ステップごとの実践例題',
    examples: [
      {
        title: '暗算 — 平方の差の公式',
        problem: '26² − 22² を暗算で素早く求めます。',
        solution: '(a − b)(a + b) より (26 − 22) × (26 + 22) = 4 × 48 = 192。',
      },
      {
        title: '論理パズル — 矛盾の発見',
        problem: 'A「Aにない」B「Cにある」C「Bは嘘」。真実は1つだけ。',
        solution: 'BとCが矛盾するためAは偽となり、鍵は箱Aにあります。',
      },
      {
        title: '数学パズル — 階差数列',
        problem: '4, 7, 13, 22, 34, ? の「?」は？',
        solution: '差が +3, +6, +9, +12 と +3 ずつ増加。次は +15 → 34 + 15 = 49。',
      },
    ],
    consent: {
      title: 'プライバシーと Cookie 設定 (GDPR / TCF v2.2)',
      description:
        'LogicMathCue はスコアと言語をローカル保存します。同意いただいた場合、Google などの広告パートナーが DoubleClick を含む Cookie を使用します。',
      essentialLabel: '必須ストレージ',
      essentialDesc: '言語設定、同意状態、ローカル記録の保存に必要です。',
      adsLabel: '広告とパーソナライズ (Google AdSense / IAB TCF)',
      adsDesc: 'Google を含む第三者配信事業者が広告を表示・測定できるようにします。',
      acceptAll: 'すべて同意',
      rejectNonEssential: '必須のみ',
      savePrefs: '設定を保存',
      customize: '設定を調整',
      privacyLink: 'プライバシーポリシー',
      cookiesLink: 'Cookie ポリシー',
    },
    about: {
      title: 'LogicMathCue と Bastelar について',
      subtitle: '登録不要で使える独立系の暗算・論理トレーニングツール。',
      paragraphs: [
        'LogicMathCue は、ブラウザ上で軽快に動作する教育・実用ツールを提供する Bastelar（bastelar.com）プロジェクトの一部です。',
        'SVG 図解と WhatsApp で共有可能な決定論的チャレンジにより、日々の暗算と推論を楽しく続けられます。',
        '全10言語で問題ロジックと解説を検証し、一意の正解とわかりやすい解法を提供しています。',
      ],
      methodologyTitle: '品質と検証方針',
      methodologyPoints: [
        'シード値 (?c=) により対戦相手と完全に同じ問題セットを再現します。',
        '暗算問題は整数の割り切れと妥当な選択肢を自動検証します。',
        'すべての問題にヒントと解説を用意しています。',
      ],
    },
    privacy: {
      title: 'プライバシーポリシー',
      updated: '最終更新：2026年12月',
      intro: 'Bastelar（bastelar.com）が運営する LogicMathCue（logicmathcue.bastelar.com）では、スコアとメモをブラウザ内にのみ保存します。',
      adsenseTitle: 'Google AdSense および第三者配信 Cookie について',
      adsenseParagraphs: [
        'Google を含む第三者配信事業者は、ユーザーの過去のアクセス情報に基づいて広告を配信するため Cookie を使用します。',
        'Google が広告 Cookie（DoubleClick Cookie を含む）を使用することにより、logicmathcue.bastelar.com や他のサイトへのアクセス情報に基づいた広告表示が可能になります。',
        'ユーザーは Google 広告設定（adssettings.google.com）でパーソナライズ広告を無効にできるほか、aboutads.info で第三者 Cookie を管理できます。',
      ],
      adsSettingsLabel: 'Google 広告設定 (adssettings.google.com)',
      aboutAdsLabel: 'AboutAds でオプトアウト (aboutads.info)',
      localStorageTitle: 'ローカルストレージ',
      localStorageBody: '記録やメモは localStorage に保存され、JSON 出力や削除がいつでも可能です。',
      rightsTitle: 'GDPR に基づく権利',
      rightsBody: '開示・訂正・削除等のご請求は contacto@bastelar.com までご連絡ください。',
    },
    cookies: {
      title: 'Cookie ポリシー',
      updated: '最終更新：2026年12月',
      intro: 'LogicMathCue で使用する Cookie とローカルストレージの詳細は以下のとおりです。',
      tableHeaders: ['名称', '提供元', '目的', '保持期間'],
      rows: [
        ['logicmathcue_storage_v1', 'LogicMathCue (localStorage)', 'スコア・履歴・メモの保存。', '削除されるまで'],
        ['logicmathcue_lang_v1', 'LogicMathCue (localStorage)', '表示言語の記憶。', '削除されるまで'],
        ['logicmathcue_consent_v1', 'LogicMathCue (localStorage)', 'GDPR 同意状態の記録。', '12か月'],
        ['IDE / DSID / __gads', 'Google AdSense / DoubleClick', '広告の配信と効果測定。', 'Google ポリシー準拠'],
      ],
      manageTitle: '同意設定の管理',
      manageBody: '下のボタンからいつでも設定を変更できます。',
      openSettingsBtn: 'Cookie 設定を開く',
    },
    legal: {
      title: '法的表記',
      updated: '最終更新：2026年12月',
      ownerTitle: '運営者情報',
      ownerItems: [
        { label: '運営者', value: 'Bastelar — Web ユーティリティ (bastelar.com)' },
        { label: 'サブドメイン', value: 'https://logicmathcue.bastelar.com' },
        { label: '所在地', value: 'スペイン・マドリード（EU）' },
        { label: '連絡先メール', value: 'contacto@bastelar.com' },
      ],
      termsTitle: '利用規約およびアフィリエイト開示',
      termsParagraphs: [
        '本サービスは登録不要・無料で教育目的のトレーニングに利用できます。',
        'Amazon アソシエイト（bastelar-21）として、Amazon.es の適格販売により紹介料を得ることがあります。',
      ],
    },
    contact: {
      title: 'お問い合わせ',
      subtitle: '不具合報告、問題アイデア、プライバシーに関するご連絡はこちらへ。',
      reasonsTitle: 'お問い合わせ内容の例',
      reasons: ['技術サポートや不具合の報告。', '新しいパズルや翻訳の改善提案。', 'GDPR プライバシーおよび法務連絡。'],
      directEmailLabel: '連絡先メール：',
      formTitle: 'メッセージを作成',
      nameLabel: 'お名前',
      emailLabel: 'メールアドレス',
      topicLabel: '件名',
      topics: ['技術サポート', '問題・翻訳の提案', 'プライバシー / GDPR', 'その他'],
      messageLabel: '本文',
      messagePlaceholder: 'お問い合わせ内容をご記入ください…',
      sendMailto: 'メールアプリで開く (mailto)',
      copyMessage: 'メッセージをコピー',
      copiedNotice: 'コピーしました。contacto@bastelar.com 宛にお送りください。',
      validationError: 'お名前と本文を入力してください。',
    },
  },
};
