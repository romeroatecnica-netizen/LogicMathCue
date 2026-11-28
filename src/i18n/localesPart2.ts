import type { TranslationBundle } from './types';

export const LOCALES_PART_2: Record<'ar' | 'hi' | 'ru' | 'zh' | 'ja', TranslationBundle> = {
  ar: {
    seo: {
      title: 'LogicMathCue — تحدي الحساب الذهني والألغاز المنطقية والرياضية',
      description:
        'العب جولات سريعة من الحساب الذهني والألغاز المنطقية والرياضية. حقق أطول سلسلة إجابات، قِس الثواني وشارك التحدي والعودة عبر واتساب بدون خادم.',
      ogTitle: 'LogicMathCue — تحدي الحساب الذهني والألغاز عبر واتساب',
      ogDescription:
        'تحدَّ أصدقاءك عبر رابط واتساب في نفس الجولة تماماً. قارن النقاط والإجابات الصحيحة والثواني وأرسل تحدي العودة.',
      howToName: 'كيفية اللعب وإرسال تحدي الحساب الذهني عبر واتساب',
      howToSteps: [
        {
          name: 'اختر النمط ومستوى الصعوبة وطول الجولة',
          text: 'اختر الكل مختلط، الحساب الذهني، الألغاز المنطقية، أو الألغاز الرياضية في المستوى القياسي أو التحدي من 6 أو 8 أو 10 تحديات.',
        },
        {
          name: 'حلّ باستخدام المخطط البصري وحافظ على السلسلة',
          text: 'راجع مخطط LogicMathSvg، استخدم التلميح الاختياري عند الحاجة، واجمع نقاط السلسلة مع استمرار المؤقت.',
        },
        {
          name: 'شارك عبر واتساب وقارن النتائج',
          text: 'أرسل رابط التحدي المرمز عبر واتساب ليلعب صديقك نفس الأسئلة تماماً ويقارن النقاط والثواني.',
        },
      ],
      faqItems: [
        {
          question: 'كيف يتيح رابط واتساب لصديقي لعب نفس الجولة تماماً؟',
          answer:
            'يقوم LogicMathCue بترميز البذرة الحتمية والنمط والصعوبة والطول ونتيجتك مباشرة داخل معامل ?c= في الرابط دون الحاجة إلى خادم.',
        },
        {
          question: 'كيف تُحسب السلسلة والتلميحات والتعادل؟',
          answer:
            'الإجابة الصحيحة تمنح 100 نقطة (150 في التحدي) مع +25 لكل إجابة متتالية. عند تساوي النقاط يفوز الأسرع في الثواني.',
        },
        {
          question: 'هل يمكنني حفظ نتائجي بصيغة JSON وطباعتها؟',
          answer:
            'نعم، تُحفظ الأرقام القياسية والملاحظات محلياً في localStorage مع تصدير واستيراد JSON وطباعة نظيفة.',
        },
        {
          question: 'هل يستخدم الموقع أي واجهات برمجة مدفوعة للذكاء الاصطناعي؟',
          answer:
            'لا، جميع مولدات الحساب والألغاز والمخططات تعمل 100% محلياً في المتصفح.',
        },
      ],
    },
    nav: {
      play: 'ابدأ التحدي',
      modes: 'الأنماط',
      records: 'السجلات والملاحظات',
      guide: 'الدليل والأسئلة',
      languageLabel: 'اللغة',
    },
    hero: {
      kicker: 'ساحة ذكاء حتمية · تحدٍ عبر الرابط وواتساب',
      title: 'تحدي الحساب الذهني والألغاز المنطقية والرياضية',
      subtitle:
        'درّب سرعة الحساب والاستنتاج المنطقي والأنماط العددية بمخططات SVG واضحة. ابنِ سلسلة إجابات، قِس الثواني، وشارك نفس الجولة تماماً عبر واتساب.',
      quickStartCta: 'ابدأ جولة فورية',
      howChallengeWorks: 'مرمّز في الرابط · بدون تسجيل',
    },
    setup: {
      title: 'إعداد جولتك',
      modeLabel: 'نمط التحدي',
      modes: {
        mixed: 'مختلط (الكل)',
        mental: 'الحساب الذهني',
        logic: 'ألغاز منطقية',
        puzzle: 'ألغاز رياضية',
      },
      modeDescriptions: {
        mixed: 'مزيج متوازن من الحساب الذهني والاستنتاج المنطقي والمتتاليات.',
        mental: 'نسب مئوية سريعة، عمليات متسلسلة، تناسب وتفكيك الأعداد.',
        logic: 'ترتيب استنتاجي، صناديق الصدق والكذب، موازين ومجموعات.',
        puzzle: 'متتاليات من الدرجة الثانية، معادلات رمزية، مصفوفات 3×3 وزوايا.',
      },
      difficultyLabel: 'الصعوبة',
      standard: 'قياسي',
      challenge: 'تحدي',
      lengthLabel: 'طول الجولة',
      challengesUnit: 'تحديات',
      nicknameLabel: 'اسمك للتحدي (اختياري)',
      nicknamePlaceholder: 'مثال: عمر',
      startRound: 'ابدأ الجولة',
      soundOn: 'الصوت مفعل',
      soundOff: 'الصوت مكتوم',
      copyFreshLink: 'نسخ رابط جولة للمشاركة',
      linkCopied: 'تم نسخ الرابط',
    },
    rivalBanner: {
      title: 'تحدٍ وارد من منافس',
      subtitle: 'العب نفس الأسئلة المرمّزة تماماً وتجاوز هذه النتيجة:',
      rivalNameFallback: 'المتحدي',
      targetScore: 'النقاط المطلوب تجاوزها',
      targetAccuracy: 'الدقة',
      targetTime: 'الوقت',
      targetStreak: 'أفضل سلسلة',
      acceptChallenge: 'قبول ولعب نفس الجولة',
      dismissChallenge: 'اللعب منفرداً',
    },
    hud: {
      questionOf: 'التحدي',
      score: 'النقاط',
      correct: 'صحيح',
      wrong: 'خطأ',
      streak: 'السلسلة',
      seconds: 'ثانية',
      rivalTarget: 'هدف المنافس',
      categories: {
        mental: 'حساب ذهني',
        logic: 'لغز منطقي',
        puzzle: 'لغز رياضي',
      },
    },
    play: {
      svgTitle: 'مخطط بصري للنمط والعلاقة',
      useHint: 'إظهار تلميح',
      hintCostLabel: 'التكلفة',
      hintRevealed: 'تلميح',
      numericPlaceholder: 'اكتب الرقم…',
      submitNumber: 'تحقق',
      orPickOption: 'اختر إجابة (المفاتيح 1–4):',
      correctFeedback: 'إجابة دقيقة!',
      wrongFeedback: 'ليست صحيحة.',
      correctAnswerWas: 'الإجابة الصحيحة',
      nextChallenge: 'التحدي التالي',
      finishRound: 'عرض النتيجة والمشاركة',
      abortRound: 'إعادة / إعداد',
      keyboardTip: 'نصيحة: اضغط 1–4 للإجابة و Enter للمتابعة.',
    },
    summary: {
      title: 'اكتملت الجولة',
      subtitle: 'تحدٍ حتمي جاهز للمشاركة والمقارنة',
      pointsLabel: 'مجموع النقاط',
      accuracyLabel: 'الإجابات الصحيحة',
      timeLabel: 'الوقت المستغرق',
      bestStreakLabel: 'أفضل سلسلة',
      hintsLabel: 'التلميحات المستخدمة',
      comparisonTitle: 'مقارنة مباشرة',
      youLabel: 'أنت',
      rivalLabel: 'المنافس',
      outcomeWin: 'فوز — لقد تغلبت على نتيجة المنافس!',
      outcomeTie: 'تعادل تام!',
      outcomeLoss: 'المنافس لا يزال متقدماً — هل ترسل تحدي عودة؟',
      shareWhatsApp: 'تحدّ عبر واتساب',
      copyChallengeLink: 'نسخ رابط التحدي',
      sendRematchWhatsApp: 'إرسال عودة عبر واتساب',
      copyRematchLink: 'نسخ رابط العودة',
      playNewRound: 'جولة جديدة',
      printSummary: 'طباعة الملخص',
      breakdownTitle: 'تفاصيل الأسئلة والشرح',
      whatsAppTemplate:
        'تحدي LogicMathCue! حققت {score} نقطة ({correct}/{total}، سلسلة {streak}) خلال {seconds} ث في {mode} ({difficulty}). تغلب على نتيجتي في نفس الجولة: {url}',
      whatsAppRematchTemplate:
        'عودة LogicMathCue! لعبت جولتك وحققت {score} نقطة ({correct}/{total}) في {seconds} ث. الآن حاول هزيمة جولتي الجديدة: {url}',
      freshChallengeTemplate:
        'هل يمكنك التغلب على جولة LogicMathCue ({mode}، {difficulty}، {total} تحديات)؟ العب نفس الأسئلة هنا: {url}',
    },
    records: {
      title: 'السجلات المحلية والتاريخ والملاحظات',
      subtitle: 'محفوظة 100% في متصفحك مع نسخ احتياطي JSON وطباعة نظيفة',
      bestScore: 'أعلى نقاط',
      bestStreak: 'أطول سلسلة',
      roundsPlayed: 'الجولات المكتملة',
      accuracyRate: 'الدقة الإجمالية',
      historyTitle: 'أحدث الجولات',
      emptyHistory: 'أكمل جولة لتسجيل نقاطك وثوانيك.',
      notesTitle: 'دفتر الملاحظات والاستراتيجية',
      notesPlaceholder: 'دوّن اختصارات الحساب الذهني أو قواعد المتتاليات…',
      exportJson: 'تصدير JSON',
      importJson: 'استيراد JSON',
      importSuccess: 'تم استيراد نسخة JSON بنجاح.',
      importError: 'ملف JSON غير صالح.',
      printSheet: 'طباعة الورقة',
      clearData: 'مسح البيانات المحلية',
      confirmClear: 'تأكيد المسح',
      cancelClear: 'إلغاء',
      vsRival: 'ضد المنافس',
    },
    affiliate: {
      title: 'أدوات موصى بها للمنطق والحساب والتركيز',
      subtitle: 'ألعاب ذكاء ومؤقتات وكتب ألغاز الأكثر مبيعاً على Amazon.es',
      approxPricePrefix: 'تقريباً',
      viewOnAmazon: 'عرض على Amazon.es',
      disclosure:
        'إفصاح الشراكة: بصفتنا شريكاً لبرنامج أمازون (bastelar-21)، يحصل LogicMathCue على عمولة من المشتريات المؤهلة دون أي تكلفة إضافية عليك.',
    },
    ads: {
      label: 'إعلان',
    },
    guide: {
      title: 'كيف تتقن الحساب الذهني والألغاز المنطقية وتحديات واتساب',
      intro:
        'الجولات القصيرة المؤقتة تطور سرعة البديهة والذاكرة العاملة أسرع بكثير من القراءة السلبية.',
      articles: [
        {
          title: '1. درّب الحساب الذهني دون الاعتماد على الآلة الحاسبة',
          body: 'فكّك الضرب إلى عشرات وآحاد، واحسب النسب المئوية من خلال 10% و5%، واستفد من اختصار الفرق بين مربعين: a² − b² = (a − b)(a + b).',
        },
        {
          title: '2. منهجية واضحة للألغاز المنطقية والمتتاليات',
          body: 'تأمل مخطط LogicMathSvg قبل الاختيار: رتّب المعطيات على خط، وابحث عن العبارات المتناقضة في ألغاز الصدق والكذب، وافحص فروق الدرجة الثانية.',
        },
        {
          title: '3. كيف تعمل تحديات واتساب بدون خادم',
          body: 'تُرمّز البذرة ونتيجتك داخل معامل ?c= في الرابط، فيعيد متصفح صديقك بناء الأسئلة نفسها بدقة.',
        },
        {
          title: '4. حماية السلسلة والموازنة بين السرعة والدقة',
          body: 'كل إجابة صحيحة متتالية تمنح +25 نقطة إضافية. استخدام تلميح في الوقت المناسب أوفر من خسارة سلسلة طويلة.',
        },
      ],
      faqTitle: 'الأسئلة الشائعة',
      localNotice:
        '100% client-side mental math, logic riddle, and math puzzle challenge game. Challenges are encoded in the share link without a backend, and all scores and notes run locally in your browser without AI API calls.',
    },
    footer: {
      brandNote: 'LogicMathCue · ساحة حتمية للحساب الذهني والألغاز',
      canonicalNotice: 'النطاق الأساسي: https://logicmathcue.bastelar.com',
    },
  },

  hi: {
    seo: {
      title: 'LogicMathCue — मानसिक गणित, तर्क पहेलियाँ और गणित चैलेंज',
      description:
        'तेज़ मानसिक गणित, तर्क पहेलियाँ और गणितीय अनुक्रम खेलें। स्ट्रीक बनाएँ, सेकंड मापें और बिना सर्वर WhatsApp लिंक से दोस्तों को चुनौती व रीमैच भेजें।',
      ogTitle: 'LogicMathCue — WhatsApp पर मानसिक गणित और तर्क चैलेंज',
      ogDescription:
        'WhatsApp लिंक से दोस्तों को ठीक उसी राउंड में चुनौती दें। अंक, सटीकता और सेकंड की तुलना करें और रीमैच भेजें।',
      howToName: 'WhatsApp पर मानसिक गणित और तर्क चैलेंज कैसे खेलें और भेजें',
      howToSteps: [
        {
          name: 'मोड, कठिनाई और राउंड लंबाई चुनें',
          text: 'स्टैंडर्ड या चैलेंज स्तर पर 6, 8 या 10 प्रश्नों के लिए मिक्स्ड, मानसिक गणित, तर्क पहेलियाँ या गणित पहेलियाँ चुनें।',
        },
        {
          name: 'SVG आरेख से हल करें और स्ट्रीक बनाएँ',
          text: 'LogicMathSvg आरेख देखें, ज़रूरत हो तो हिंट लें और टाइमर के साथ लगातार सही उत्तर दें।',
        },
        {
          name: 'WhatsApp पर साझा करें और स्कोर की तुलना करें',
          text: 'URL में एन्कोड किया गया लिंक भेजें ताकि आपका मित्र ठीक वही प्रश्न खेले और रीमैच भेजे।',
        },
      ],
      faqItems: [
        {
          question: 'WhatsApp लिंक से मेरा मित्र ठीक वही राउंड कैसे खेल पाता है?',
          answer:
            'LogicMathCue राउंड का सीड, मोड, कठिनाई, लंबाई और आपका स्कोर सीधे ?c= URL पैरामीटर में एन्कोड करता है — बिना किसी सर्वर के।',
        },
        {
          question: 'स्ट्रीक, हिंट और टाई कैसे गिने जाते हैं?',
          answer:
            'सही उत्तर पर 100 अंक (चैलेंज में 150) और हर लगातार स्ट्रीक चरण पर +25 बोनस मिलता है। बराबर अंक होने पर कम सेकंड वाला जीतता है।',
        },
        {
          question: 'क्या मैं JSON बैकअप और प्रिंट ले सकता हूँ?',
          answer:
            'हाँ, सभी रिकॉर्ड और नोट्स ब्राउज़र के localStorage में सुरक्षित रहते हैं और JSON एक्सपोर्ट/इम्पोर्ट व प्रिंट का विकल्प मिलता है।',
        },
        {
          question: 'क्या इसमें कोई पेड AI API कॉल होती है?',
          answer:
            'नहीं, सब कुछ 100% आपके ब्राउज़र में स्थानीय रूप से चलता है।',
        },
      ],
    },
    nav: {
      play: 'खेलें',
      modes: 'मोड',
      records: 'रिकॉर्ड और नोट्स',
      guide: 'गाइड और FAQ',
      languageLabel: 'भाषा',
    },
    hero: {
      kicker: 'डिटरमिनिस्टिक ब्रेन एरीना · लिंक और WhatsApp चैलेंज',
      title: 'मानसिक गणित, तर्क पहेलियाँ और गणित पज़ल चैलेंज',
      subtitle:
        'स्पष्ट SVG आरेखों के साथ तेज़ अंकगणित, तार्किक निष्कर्ष और संख्या पैटर्न का अभ्यास करें। स्ट्रीक और सेकंड मापें तथा WhatsApp पर ठीक वही राउंड साझा करें।',
      quickStartCta: 'तुरंत राउंड शुरू करें',
      howChallengeWorks: 'URL में एन्कोडेड · बिना साइन-अप',
    },
    setup: {
      title: 'अपना राउंड सेट करें',
      modeLabel: 'चैलेंज मोड',
      modes: {
        mixed: 'मिक्स्ड (सभी)',
        mental: 'मानसिक गणित',
        logic: 'तर्क पहेलियाँ',
        puzzle: 'गणित पहेलियाँ',
      },
      modeDescriptions: {
        mixed: 'मानसिक गणित, तर्क पहेलियों और संख्या पैटर्न का संतुलित मिश्रण।',
        mental: 'प्रतिशत, श्रृंखला गणना, अनुपात और तेज़ विभाजन ट्रिक्स।',
        logic: 'क्रम निर्धारण, सत्य/असत्य बॉक्स, तराजू और समुच्चय तर्क।',
        puzzle: 'द्वितीय-क्रम अनुक्रम, प्रतीक समीकरण, 3×3 तालिका और कोण।',
      },
      difficultyLabel: 'कठिनाई',
      standard: 'स्टैंडर्ड',
      challenge: 'चैलेंज',
      lengthLabel: 'राउंड लंबाई',
      challengesUnit: 'प्रश्न',
      nicknameLabel: 'आपका नाम (वैकल्पिक)',
      nicknamePlaceholder: 'जैसे: आरव',
      startRound: 'राउंड शुरू करें',
      soundOn: 'ध्वनि चालू',
      soundOff: 'ध्वनि बंद',
      copyFreshLink: 'शेयर करने योग्य राउंड लिंक कॉपी करें',
      linkCopied: 'लिंक कॉपी हो गया',
    },
    rivalBanner: {
      title: 'प्रतिद्वंद्वी का चैलेंज मिला',
      subtitle: 'ठीक वही प्रश्न खेलें और इस स्कोर को हराएँ:',
      rivalNameFallback: 'चैलेंजर',
      targetScore: 'लक्ष्य अंक',
      targetAccuracy: 'सटीकता',
      targetTime: 'समय',
      targetStreak: 'सर्वश्रेष्ठ स्ट्रीक',
      acceptChallenge: 'चैलेंज स्वीकार करें',
      dismissChallenge: 'अकेले खेलें',
    },
    hud: {
      questionOf: 'प्रश्न',
      score: 'अंक',
      correct: 'सही',
      wrong: 'गलत',
      streak: 'स्ट्रीक',
      seconds: 'सेकंड',
      rivalTarget: 'प्रतिद्वंद्वी लक्ष्य',
      categories: {
        mental: 'मानसिक गणित',
        logic: 'तर्क पहेली',
        puzzle: 'गणित पहेली',
      },
    },
    play: {
      svgTitle: 'पैटर्न और संबंध का दृश्य आरेख',
      useHint: 'हिंट देखें',
      hintCostLabel: 'लागत',
      hintRevealed: 'हिंट',
      numericPlaceholder: 'संख्या लिखें…',
      submitNumber: 'जाँचें',
      orPickOption: 'विकल्प चुनें (कुंजी 1–4):',
      correctFeedback: 'बिल्कुल सही!',
      wrongFeedback: 'सही नहीं है।',
      correctAnswerWas: 'सही उत्तर',
      nextChallenge: 'अगला प्रश्न',
      finishRound: 'परिणाम देखें और साझा करें',
      abortRound: 'पुनः प्रारंभ करें',
      keyboardTip: 'सुझाव: उत्तर के लिए 1–4 और आगे बढ़ने के लिए Enter दबाएँ।',
    },
    summary: {
      title: 'राउंड पूरा हुआ',
      subtitle: 'साझा करने और तुलना करने के लिए तैयार',
      pointsLabel: 'कुल अंक',
      accuracyLabel: 'सटीकता',
      timeLabel: 'कुल समय',
      bestStreakLabel: 'सर्वश्रेष्ठ स्ट्रीक',
      hintsLabel: 'उपयोग किए गए हिंट',
      comparisonTitle: 'आमने-सामने तुलना',
      youLabel: 'आप',
      rivalLabel: 'प्रतिद्वंद्वी',
      outcomeWin: 'जीत — आपने प्रतिद्वंद्वी को हराया!',
      outcomeTie: 'बिल्कुल बराबरी!',
      outcomeLoss: 'प्रतिद्वंद्वी आगे है — रीमैच भेजें?',
      shareWhatsApp: 'WhatsApp पर चैलेंज करें',
      copyChallengeLink: 'चैलेंज लिंक कॉपी करें',
      sendRematchWhatsApp: 'WhatsApp पर रीमैच भेजें',
      copyRematchLink: 'रीमैच लिंक कॉपी करें',
      playNewRound: 'नया राउंड खेलें',
      printSummary: 'सारांश प्रिंट करें',
      breakdownTitle: 'प्रश्नों का विवरण और व्याख्या',
      whatsAppTemplate:
        'LogicMathCue चैलेंज! मैंने {mode} ({difficulty}) में {seconds}s में {score} अंक ({correct}/{total}, स्ट्रीक {streak}) बनाए। ठीक इसी राउंड में मुझे हराएँ: {url}',
      whatsAppRematchTemplate:
        'LogicMathCue रीमैच! मैंने आपके राउंड में {seconds}s में {score} अंक ({correct}/{total}) बनाए। अब मेरे नए राउंड को हराएँ: {url}',
      freshChallengeTemplate:
        'क्या आप इस LogicMathCue राउंड ({mode}, {difficulty}, {total} प्रश्न) को हरा सकते हैं? यहाँ खेलें: {url}',
    },
    records: {
      title: 'स्थानीय रिकॉर्ड, इतिहास और नोट्स',
      subtitle: 'JSON बैकअप और प्रिंट के साथ 100% आपके ब्राउज़र में सहेजा गया',
      bestScore: 'सर्वश्रेष्ठ स्कोर',
      bestStreak: 'अधिकतम स्ट्रीक',
      roundsPlayed: 'खेले गए राउंड',
      accuracyRate: 'कुल सटीकता',
      historyTitle: 'हाल के राउंड',
      emptyHistory: 'अंक, सटीकता और सेकंड सहेजने के लिए एक राउंड पूरा करें।',
      notesTitle: 'गणित ट्रिक्स और रणनीति नोट्स',
      notesPlaceholder: 'यहाँ मानसिक गणित शॉर्टकट या अनुक्रम नियम लिखें…',
      exportJson: 'JSON एक्सपोर्ट',
      importJson: 'JSON इम्पोर्ट',
      importSuccess: 'JSON बैकअप सफलतापूर्वक इम्पोर्ट हुआ।',
      importError: 'अमान्य JSON फ़ाइल।',
      printSheet: 'शीट प्रिंट करें',
      clearData: 'डेटा रीसेट करें',
      confirmClear: 'पुष्टि करें',
      cancelClear: 'रद्द करें',
      vsRival: 'बनाम प्रतिद्वंद्वी',
    },
    affiliate: {
      title: 'तर्क, गणित और फ़ोकस के अनुशंसित उत्पाद',
      subtitle: 'Amazon.es पर लोकप्रिय पहेलियाँ, टाइमर और गणित पुस्तकें',
      approxPricePrefix: 'लगभग',
      viewOnAmazon: 'Amazon.es पर देखें',
      disclosure:
        'संबद्ध प्रकटीकरण: Amazon एसोसिएट (bastelar-21) के रूप में, LogicMathCue योग्य खरीदारी से बिना किसी अतिरिक्त शुल्क के कमीशन अर्जित करता है।',
    },
    ads: {
      label: 'प्रायोजित',
    },
    guide: {
      title: 'मानसिक गणित, तर्क पहेलियाँ और WhatsApp चैलेंज में महारत',
      intro:
        'छोटे समयबद्ध स्प्रिंट गणना की गति, कार्यशील स्मृति और तार्किक स्पष्टता को तेज़ी से बढ़ाते हैं।',
      articles: [
        {
          title: '1. बिना कैलकुलेटर मानसिक गणित का अभ्यास',
          body: 'गुणा को दहाई और इकाई में तोड़ें, 10% व 5% के आधार पर प्रतिशत निकालें और a² − b² = (a − b)(a + b) जैसे शॉर्टकट अपनाएँ।',
        },
        {
          title: '2. तर्क पहेलियों और अनुक्रमों की व्यवस्थित विधि',
          body: 'LogicMathSvg आरेख को ध्यान से देखें: क्रम को एक रेखा पर रखें, परस्पर विरोधी कथन खोजें और संख्या अनुक्रमों के अंतर की जाँच करें।',
        },
        {
          title: '3. बिना सर्वर WhatsApp चैलेंज कैसे काम करते हैं',
          body: 'राउंड का सीड और स्कोर ?c= लिंक में एन्कोड रहता है, जिससे आपका मित्र ठीक उन्हीं प्रश्नों पर खेलता है।',
        },
        {
          title: '4. स्ट्रीक बचाना और गति बनाम सटीकता',
          body: 'लगातार सही उत्तर +25 स्ट्रीक बोनस देते हैं। अटकने पर छोटा हिंट लेना अक्सर बड़ी स्ट्रीक बचा लेता है।',
        },
      ],
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
      localNotice:
        '100% client-side mental math, logic riddle, and math puzzle challenge game. Challenges are encoded in the share link without a backend, and all scores and notes run locally in your browser without AI API calls.',
    },
    footer: {
      brandNote: 'LogicMathCue · मानसिक गणित और तर्क चैलेंज एरीना',
      canonicalNotice: 'मुख्य डोमेन: https://logicmathcue.bastelar.com',
    },
  },

  ru: {
    seo: {
      title: 'LogicMathCue — Устный счёт, логические загадки и мат. вызовы',
      description:
        'Быстрые раунды по устному счёту, логике и математическим головоломкам. Набирайте серию, засекайте секунды и отправляйте вызов или реванш в WhatsApp без сервера.',
      ogTitle: 'LogicMathCue — Математический и логический вызов в WhatsApp',
      ogDescription:
        'Соревнуйтесь с друзьями по ссылке в WhatsApp на абсолютно одинаковом раунде. Сравните очки, точность и секунды.',
      howToName: 'Как играть и отправлять математический вызов в WhatsApp',
      howToSteps: [
        {
          name: 'Выберите режим, сложность и длину раунда',
          text: 'Выберите Смешанный, Устный счёт, Логику или Задачи на уровне Стандарт или Вызов (6, 8 или 10 заданий).',
        },
        {
          name: 'Решайте с опорой на SVG-схемы и копите серию',
          text: 'Используйте схему LogicMathSvg, при желании берите подсказку и набирайте бонус серии пока идёт таймер.',
        },
        {
          name: 'Поделитесь в WhatsApp и сравните очки',
          text: 'Отправьте ссылку, закодированную в URL, чтобы соперник прошёл те же задания и отправил реванш.',
        },
      ],
      faqItems: [
        {
          question: 'Как ссылка WhatsApp запускает точно такой же раунд?',
          answer:
            'LogicMathCue кодирует детерминированное зерно генерации, режим, сложность, длину и ваш результат прямо в параметр ?c= без сервера.',
        },
        {
          question: 'Как начисляются очки за серию и решаются ничьи?',
          answer:
            'Верный ответ даёт 100 очков (150 в Вызове) плюс +25 за каждый шаг серии. При равенстве очков побеждает меньшее время в секундах.',
        },
        {
          question: 'Можно ли сохранить рекорды в JSON и распечатать?',
          answer:
            'Да, все рекорды и заметки хранятся в localStorage с экспортом/импортом JSON и чистой печатью.',
        },
        {
          question: 'Используются ли внешние API или платный ИИ?',
          answer:
            'Нет, вся логика работает на 100% локально в браузере.',
        },
      ],
    },
    nav: {
      play: 'Играть',
      modes: 'Режимы',
      records: 'Рекорды и заметки',
      guide: 'Советы и FAQ',
      languageLabel: 'Язык',
    },
    hero: {
      kicker: 'Детерминированная арена задач · Ссылка и WhatsApp',
      title: 'Вызов по устному счёту, логическим загадкам и математике',
      subtitle:
        'Тренируйте быстрый счёт, дедукцию и числовые закономерности со схемами SVG. Собирайте серии, фиксируйте секунды и бросайте вызов друзьям в WhatsApp на том же раунде.',
      quickStartCta: 'Начать раунд сейчас',
      howChallengeWorks: 'Зашито в URL · Без регистрации',
    },
    setup: {
      title: 'Настройка раунда',
      modeLabel: 'Режим игры',
      modes: {
        mixed: 'Всё вместе',
        mental: 'Устный счёт',
        logic: 'Логика',
        puzzle: 'Мат. головоломки',
      },
      modeDescriptions: {
        mixed: 'Сбалансированное чередование счёта, логических загадок и рядов.',
        mental: 'Проценты, цепочки действий, пропорции и быстрое разложение.',
        logic: 'Порядок, шкатулки правды/лжи, взвешивания и пересечение множеств.',
        puzzle: 'Последовательности 2-го порядка, символы, матрицы 3×3 и углы.',
      },
      difficultyLabel: 'Сложность',
      standard: 'Стандарт',
      challenge: 'Вызов',
      lengthLabel: 'Длина раунда',
      challengesUnit: 'задач',
      nicknameLabel: 'Ваше имя (необязательно)',
      nicknamePlaceholder: 'Напр. Алексей',
      startRound: 'Старт',
      soundOn: 'Звук вкл.',
      soundOff: 'Звук выкл.',
      copyFreshLink: 'Копировать ссылку на раунд',
      linkCopied: 'Ссылка скопирована',
    },
    rivalBanner: {
      title: 'Входящий вызов соперника',
      subtitle: 'Пройдите точно те же задания и превзойдите этот результат:',
      rivalNameFallback: 'Соперник',
      targetScore: 'Цель по очкам',
      targetAccuracy: 'Точность',
      targetTime: 'Время',
      targetStreak: 'Макс. серия',
      acceptChallenge: 'Принять вызов',
      dismissChallenge: 'Играть одному',
    },
    hud: {
      questionOf: 'Задача',
      score: 'Очки',
      correct: 'Верно',
      wrong: 'Ошибки',
      streak: 'Серия',
      seconds: 'Секунды',
      rivalTarget: 'Цель соперника',
      categories: {
        mental: 'Устный счёт',
        logic: 'Логика',
        puzzle: 'Головоломка',
      },
    },
    play: {
      svgTitle: 'Визуальная схема закономерности',
      useHint: 'Подсказка',
      hintCostLabel: 'Цена',
      hintRevealed: 'Подсказка',
      numericPlaceholder: 'Введите число…',
      submitNumber: 'Проверить',
      orPickOption: 'Выберите ответ (клавиши 1–4):',
      correctFeedback: 'Точно!',
      wrongFeedback: 'Неверно.',
      correctAnswerWas: 'Правильный ответ',
      nextChallenge: 'Следующая задача',
      finishRound: 'Итоги и отправка',
      abortRound: 'Сбросить / Меню',
      keyboardTip: 'Совет: клавиши 1–4 для ответа и Enter для продолжения.',
    },
    summary: {
      title: 'Раунд завершён',
      subtitle: 'Детерминированный вызов готов к отправке',
      pointsLabel: 'Всего очков',
      accuracyLabel: 'Точность',
      timeLabel: 'Затрачено',
      bestStreakLabel: 'Лучшая серия',
      hintsLabel: 'Подсказок',
      comparisonTitle: 'Сравнение с соперником',
      youLabel: 'Вы',
      rivalLabel: 'Соперник',
      outcomeWin: 'Победа — вы превзошли соперника!',
      outcomeTie: 'Точная ничья!',
      outcomeLoss: 'Соперник впереди — отправить реванш?',
      shareWhatsApp: 'Вызов в WhatsApp',
      copyChallengeLink: 'Копировать ссылку',
      sendRematchWhatsApp: 'Реванш в WhatsApp',
      copyRematchLink: 'Ссылка на реванш',
      playNewRound: 'Новый раунд',
      printSummary: 'Печать',
      breakdownTitle: 'Разбор задач и объяснения',
      whatsAppTemplate:
        'Вызов LogicMathCue! Я набрал {score} очк. ({correct}/{total}, серия {streak}) за {seconds}с в режиме {mode} ({difficulty}). Побей мой результат на том же раунде: {url}',
      whatsAppRematchTemplate:
        'Реванш LogicMathCue! В твоём раунде у меня {score} очк. ({correct}/{total}) за {seconds}с. Теперь попробуй побить мой новый раунд: {url}',
      freshChallengeTemplate:
        'Сможешь пройти этот раунд LogicMathCue ({mode}, {difficulty}, {total} задач)? Ссылка: {url}',
    },
    records: {
      title: 'Локальные рекорды, история и заметки',
      subtitle: 'Хранится на 100% в браузере с экспортом JSON и печатью',
      bestScore: 'Лучший счёт',
      bestStreak: 'Макс. серия',
      roundsPlayed: 'Раундов сыграно',
      accuracyRate: 'Общая точность',
      historyTitle: 'Недавние раунды',
      emptyHistory: 'Завершите раунд, чтобы сохранить очки, точность и время.',
      notesTitle: 'Заметки по приёмам и стратегии',
      notesPlaceholder: 'Записывайте быстрые приёмы счёта или результаты друзей…',
      exportJson: 'Экспорт JSON',
      importJson: 'Импорт JSON',
      importSuccess: 'Резервная копия JSON загружена.',
      importError: 'Неверный формат JSON.',
      printSheet: 'Печать листа',
      clearData: 'Сбросить данные',
      confirmClear: 'Подтвердить',
      cancelClear: 'Отмена',
      vsRival: 'против соперника',
    },
    affiliate: {
      title: 'Полезные товары для логики, счёта и концентрации',
      subtitle: 'Популярные головоломки, таймеры и книги задач на Amazon.es',
      approxPricePrefix: 'Около',
      viewOnAmazon: 'Открыть на Amazon.es',
      disclosure:
        'Партнёрское уведомление: как участник партнёрской программы Amazon (bastelar-21), LogicMathCue получает комиссию за подходящие покупки без доплаты для вас.',
    },
    ads: {
      label: 'Реклама',
    },
    guide: {
      title: 'Как освоить устный счёт, логику и дуэли в WhatsApp',
      intro:
        'Короткие спринты на время тренируют рабочую память и скорость мышления гораздо эффективнее пассивного чтения.',
      articles: [
        {
          title: '1. Устный счёт без калькулятора',
          body: 'Раскладывайте числа на десятки и единицы, опирайтесь на 10% и 5% для процентов и применяйте разность квадратов a² − b² = (a − b)(a + b).',
        },
        {
          title: '2. Метод решения логических и числовых задач',
          body: 'Изучите схему LogicMathSvg: расставьте объекты на линии, найдите взаимоисключающие фразы в задачах на правду и ложь и проверьте вторые разности в рядах.',
        },
        {
          title: '3. Как работают вызовы WhatsApp без сервера',
          body: 'Зерно генератора и ваш счёт передаются в параметре ?c=, поэтому браузер друга точно воспроизводит те же задачи.',
        },
        {
          title: '4. Защита серии и баланс скорости и точности',
          body: 'Каждый верный ответ подряд добавляет +25 очков. Своевременная подсказка часто выгоднее ошибки, обнуляющей серию.',
        },
      ],
      faqTitle: 'Частые вопросы',
      localNotice:
        '100% client-side mental math, logic riddle, and math puzzle challenge game. Challenges are encoded in the share link without a backend, and all scores and notes run locally in your browser without AI API calls.',
    },
    footer: {
      brandNote: 'LogicMathCue · Детерминированная арена устного счёта и логики',
      canonicalNotice: 'Канонический домен: https://logicmathcue.bastelar.com',
    },
  },

  zh: {
    seo: {
      title: 'LogicMathCue — 心算、逻辑谜题与数学挑战赛',
      description:
        '快速进行心算、逻辑推理与数学规律挑战。累计连胜、精确计时，无需服务器即可生成 WhatsApp 挑战链接，比拼得分与用时并发起复赛。',
      ogTitle: 'LogicMathCue — WhatsApp 心算与逻辑谜题挑战',
      ogDescription:
        '通过 WhatsApp 链接邀请好友挑战完全相同的题目，比拼分数、正确率与秒数，一键发起复赛。',
      howToName: '如何游玩并通过 WhatsApp 发送心算逻辑挑战',
      howToSteps: [
        {
          name: '选择模式、难度与题数',
          text: '在标准或挑战难度下选择综合混合、心算、逻辑谜题或数学谜题（6、8 或 10 题）。',
        },
        {
          name: '借助 SVG 图示解题并保持连胜',
          text: '查看 LogicMathSvg 视觉提示，按需使用提示功能，在计时器运行期间连续答对获取连胜加分。',
        },
        {
          name: '分享至 WhatsApp 并对比战绩',
          text: '发送编码在网址中的挑战链接，让好友挑战完全相同的题目并对比分数与秒数。',
        },
      ],
      faqItems: [
        {
          question: '为什么 WhatsApp 链接能让好友玩到完全相同的题目？',
          answer:
            'LogicMathCue 将确定性随机种子、模式、难度、题数以及你的分数、正确率与秒数直接编码在 ?c= 链接参数中，无需后端服务器。',
        },
        {
          question: '连胜加分、提示扣分和同分平局如何判定？',
          answer:
            '每题基础分 100 分（挑战难度 150 分），每连续答对增加 +25 连胜加分。总分相同时，用时更少（秒数更短）的一方获胜。',
        },
        {
          question: '可以导出 JSON 备份并打印成绩单吗？',
          answer:
            '可以，所有最高分、历史记录与笔记均保存在浏览器 localStorage 中，支持 JSON 导入导出和 @media print 打印排版。',
        },
        {
          question: '会调用任何付费 AI 接口或外部后端吗？',
          answer:
            '不会，所有心算生成、逻辑题库、SVG 图示和挑战系统均 100% 在浏览器本地运行。',
        },
      ],
    },
    nav: {
      play: '开始挑战',
      modes: '模式',
      records: '战绩与笔记',
      guide: '技巧与问答',
      languageLabel: '语言',
    },
    hero: {
      kicker: '确定性脑力竞技场 · 链接与 WhatsApp 复赛',
      title: '心算、逻辑谜题与数学规律挑战赛',
      subtitle:
        '借助清晰的静态 SVG 图示训练快速心算、逻辑推理与数列规律。保持连胜并记录秒数，通过 WhatsApp 发送完全相同的题目与好友一决高下。',
      quickStartCta: '立即开局',
      howChallengeWorks: '链接直接编码 · 无需注册',
    },
    setup: {
      title: '配置本轮挑战',
      modeLabel: '挑战模式',
      modes: {
        mixed: '综合混合',
        mental: '心算冲刺',
        logic: '逻辑谜题',
        puzzle: '数学谜题',
      },
      modeDescriptions: {
        mixed: '均衡交替涵盖心算、逻辑推理与数字谜题。',
        mental: '百分比速算、连环运算、比例换算与拆分巧算。',
        logic: '排序推理、真假陈述盒、天平称重与集合交集。',
        puzzle: '二阶等差数列、符号代数方程、3×3 矩阵与时钟角度。',
      },
      difficultyLabel: '难度级别',
      standard: '标准',
      challenge: '挑战',
      lengthLabel: '题目数量',
      challengesUnit: '题',
      nicknameLabel: '挑战者昵称（可选）',
      nicknamePlaceholder: '例如：小李',
      startRound: '开始挑战',
      soundOn: '音效开启',
      soundOff: '音效静音',
      copyFreshLink: '复制本轮挑战链接',
      linkCopied: '链接已复制',
    },
    rivalBanner: {
      title: '收到好友挑战书',
      subtitle: '挑战完全相同的随机种子题目并超越此成绩：',
      rivalNameFallback: '挑战者',
      targetScore: '目标分数',
      targetAccuracy: '正确率',
      targetTime: '用时',
      targetStreak: '最高连胜',
      acceptChallenge: '接受挑战并开局',
      dismissChallenge: '改为单人练习',
    },
    hud: {
      questionOf: '第',
      score: '得分',
      correct: '答对',
      wrong: '答错',
      streak: '连胜',
      seconds: '秒数',
      rivalTarget: '对手目标',
      categories: {
        mental: '心算',
        logic: '逻辑谜题',
        puzzle: '数学谜题',
      },
    },
    play: {
      svgTitle: '规律与关系 SVG 示意图',
      useHint: '查看提示',
      hintCostLabel: '扣分',
      hintRevealed: '提示',
      numericPlaceholder: '输入数字答案…',
      submitNumber: '确认',
      orPickOption: '选择答案（快捷键 1–4）：',
      correctFeedback: '回答正确！',
      wrongFeedback: '差一点。',
      correctAnswerWas: '正确答案',
      nextChallenge: '下一题',
      finishRound: '查看成绩并分享',
      abortRound: '重新配置',
      keyboardTip: '提示：按数字键 1–4 答题，Enter 键进入下一题。',
    },
    summary: {
      title: '本轮挑战完成',
      subtitle: '同一套题目的对比链接已生成',
      pointsLabel: '总得分',
      accuracyLabel: '正确率',
      timeLabel: '总用时',
      bestStreakLabel: '最高连胜',
      hintsLabel: '使用提示',
      comparisonTitle: '正面战绩对比',
      youLabel: '你',
      rivalLabel: '对手',
      outcomeWin: '胜利 — 你超越了对手的成绩！',
      outcomeTie: '完全平局！',
      outcomeLoss: '对手暂时领先 — 发送复赛反击？',
      shareWhatsApp: '通过 WhatsApp 发起挑战',
      copyChallengeLink: '复制挑战链接',
      sendRematchWhatsApp: '通过 WhatsApp 发起复赛',
      copyRematchLink: '复制复赛链接',
      playNewRound: '再来一局',
      printSummary: '打印成绩单',
      breakdownTitle: '题目复盘与解析',
      whatsAppTemplate:
        'LogicMathCue 脑力挑战！我在 {mode}（{difficulty}）用时 {seconds}秒 拿下 {score} 分（对 {correct}/{total}，连胜 {streak}）。来挑战同一轮题目： {url}',
      whatsAppRematchTemplate:
        'LogicMathCue 复赛通知！我在你的回合中用时 {seconds}秒 取得 {score} 分（对 {correct}/{total}）。来挑战我的新回合吧： {url}',
      freshChallengeTemplate:
        '你能战胜这轮 LogicMathCue（{mode}，{difficulty}，{total} 题）吗？点击挑战同款题目： {url}',
    },
    records: {
      title: '本地战绩、历史记录与笔记',
      subtitle: '100% 保存在浏览器本地，支持 JSON 备份与打印',
      bestScore: '最高分',
      bestStreak: '最高连胜',
      roundsPlayed: '累计局数',
      accuracyRate: '总正确率',
      historyTitle: '近期战绩',
      emptyHistory: '完成一局即可记录得分、正确率与秒数。',
      notesTitle: '心算技巧与思路便签',
      notesPlaceholder: '记录你的速算口诀、数列规律或好友战绩…',
      exportJson: '导出 JSON',
      importJson: '导入 JSON',
      importSuccess: 'JSON 备份导入成功。',
      importError: 'JSON 文件格式无效。',
      printSheet: '打印页面',
      clearData: '清空本地数据',
      confirmClear: '确认清空',
      cancelClear: '取消',
      vsRival: '对战',
    },
    affiliate: {
      title: '精选逻辑思维、数理与专注工具',
      subtitle: 'Amazon.es 高口碑益智玩具、计时器与思维训练书籍',
      approxPricePrefix: '约',
      viewOnAmazon: '前往 Amazon.es 查看',
      disclosure:
        '联盟披露：作为 Amazon 联盟伙伴 (bastelar-21)，LogicMathCue 会从符合条件的购买中获得佣金，不会增加您的任何费用。',
    },
    ads: {
      label: '赞助广告',
    },
    guide: {
      title: '如何提升心算速度、逻辑推理与 WhatsApp 挑战胜率',
      intro:
        '短时高效的限时冲刺，比被动阅读更能锻炼工作记忆与数理直觉。',
      articles: [
        {
          title: '1. 脱离计算器训练快速心算',
          body: '把两位数乘法拆分为整十和个位，以 10% 和 5% 作为百分比基准，并善用平方差公式 a² − b² = (a − b)(a + b)。',
        },
        {
          title: '2. 逻辑谜题与数列规律的系统解法',
          body: '先观察 LogicMathSvg 图示：将排序条件排成序列、找出真假话谜题中直接矛盾的两句、检查数列的二阶差值。',
        },
        {
          title: '3. 无服务器 WhatsApp 挑战链接原理',
          body: '随机种子与你的成绩编码在 ?c= 参数中，好友打开后即可在本地复现完全一致的题目顺序。',
        },
        {
          title: '4. 守住连胜与权衡速度',
          body: '连胜每步额外加 25 分，贸然猜错会清零连胜。关键时刻使用一次提示往往比断连更划算。',
        },
      ],
      faqTitle: '常见问题',
      localNotice:
        '100% client-side mental math, logic riddle, and math puzzle challenge game. Challenges are encoded in the share link without a backend, and all scores and notes run locally in your browser without AI API calls.',
    },
    footer: {
      brandNote: 'LogicMathCue · 确定性心算与逻辑挑战平台',
      canonicalNotice: '规范域名：https://logicmathcue.bastelar.com',
    },
  },

  ja: {
    seo: {
      title: 'LogicMathCue — 暗算・論理パズル・数学チャレンジ',
      description:
        '高速暗算、論理クイズ、数学パズルに挑戦。連続正解ストリークと秒数を記録し、サーバー不要のリンクと WhatsApp で同じ問題を友だちに送って対戦・再戦できます。',
      ogTitle: 'LogicMathCue — WhatsApp で送れる暗算・論理チャレンジ',
      ogDescription:
        '同じ問題を WhatsApp リンクで共有してスコアと秒数を比較。即座にリマッチも送れます。',
      howToName: 'WhatsApp 暗算・論理チャレンジの遊び方と共有方法',
      howToSteps: [
        {
          name: 'モード・難易度・問題数を選ぶ',
          text: 'ミックス、暗算、論理パズル、数学パズルから選び、スタンダードまたはチャレンジで6・8・10問を設定します。',
        },
        {
          name: 'SVG 図解を見て連続正解を狙う',
          text: 'LogicMathSvg の図解をヒントに、必要ならヒント機能も使いながらタイマー計測中に連続正解を積み上げます。',
        },
        {
          name: 'WhatsApp で送ってスコアを比較する',
          text: 'URL に記録されたチャレンジリンクを送り、友だちと同一問題で得点・正解数・秒数を競い再戦します。',
        },
      ],
      faqItems: [
        {
          question: 'WhatsApp リンクでどうやってまったく同じ問題を出せるのですか？',
          answer:
            'シード値、モード、難易度、問題数、そしてあなたのスコアや秒数を ?c= パラメータに直接エンコードするため、サーバーなしで同一問題が再現されます。',
        },
        {
          question: 'ストリークや同点時の勝敗はどう決まりますか？',
          answer:
            '正解ごとに 100 点（チャレンジは 150 点）に加え、連続正解ごとに +25 点のボーナスが付きます。同点の場合は経過秒数が短い方が勝ちです。',
        },
        {
          question: '記録を JSON 保存したり印刷したりできますか？',
          answer:
            'はい。最高記録・履歴・メモは localStorage に保存され、JSON の書き出し・読み込みや印刷用レイアウトに対応しています。',
        },
        {
          question: '外部 API や有料 AI は使っていますか？',
          answer:
            'いいえ。すべての問題生成、図解 SVG、スコア比較はブラウザ内で 100% ローカル動作します。',
        },
      ],
    },
    nav: {
      play: 'プレイ',
      modes: 'モード',
      records: '記録とメモ',
      guide: '攻略とFAQ',
      languageLabel: '言語',
    },
    hero: {
      kicker: '決定論的ブレインアリーナ · URL & WhatsApp 対戦',
      title: '暗算・論理パズル・数学チャレンジ',
      subtitle:
        '見やすい SVG 図解つきで高速暗算、論理推論、数列パターンをトレーニング。連続正解と秒数を記録し、WhatsApp でまったく同じラウンドを友だちに挑めます。',
      quickStartCta: '今すぐラウンド開始',
      howChallengeWorks: 'URL にシード保存 · 登録不要',
    },
    setup: {
      title: 'ラウンド設定',
      modeLabel: 'チャレンジモード',
      modes: {
        mixed: 'ミックス（全種）',
        mental: '暗算スピード',
        logic: '論理パズル',
        puzzle: '数学パズル',
      },
      modeDescriptions: {
        mixed: '暗算、論理クイズ、数列・図形パズルをバランスよく出題。',
        mental: 'パーセント計算、連続演算、比例、面積図を使った分解暗算。',
        logic: '順序推理、嘘つき・正直者パズル、天秤、集合の重なり。',
        puzzle: '階差数列、記号方程式、3×3 数表、時計の角度パズル。',
      },
      difficultyLabel: '難易度',
      standard: 'スタンダード',
      challenge: 'チャレンジ',
      lengthLabel: '問題数',
      challengesUnit: '問',
      nicknameLabel: 'プレイヤー名（任意）',
      nicknamePlaceholder: '例：ケンジ',
      startRound: 'スタート',
      soundOn: '効果音オン',
      soundOff: '効果音オフ',
      copyFreshLink: '共有用ラウンドリンクをコピー',
      linkCopied: 'リンクをコピーしました',
    },
    rivalBanner: {
      title: 'ライバルからの挑戦状',
      subtitle: 'まったく同じ問題を解いてこの記録を上回りましょう：',
      rivalNameFallback: '挑戦者',
      targetScore: '目標スコア',
      targetAccuracy: '正解数',
      targetTime: 'タイム',
      targetStreak: '最大連続正解',
      acceptChallenge: '同じ問題に挑戦する',
      dismissChallenge: 'ソロで遊ぶ',
    },
    hud: {
      questionOf: '第',
      score: 'スコア',
      correct: '正解',
      wrong: 'ミス',
      streak: '連続',
      seconds: '秒',
      rivalTarget: 'ライバル目標',
      categories: {
        mental: '暗算',
        logic: '論理パズル',
        puzzle: '数学パズル',
      },
    },
    play: {
      svgTitle: 'パターンと関係の SVG 図解',
      useHint: 'ヒントを見る',
      hintCostLabel: 'コスト',
      hintRevealed: 'ヒント',
      numericPlaceholder: '数値を入力…',
      submitNumber: '回答する',
      orPickOption: '選択肢から選ぶ（キー 1〜4）：',
      correctFeedback: '正解！',
      wrongFeedback: '不正解。',
      correctAnswerWas: '正解は',
      nextChallenge: '次の問題へ',
      finishRound: '結果を見て共有する',
      abortRound: '設定に戻る',
      keyboardTip: 'ヒント：1〜4 キーで回答、Enter キーで次へ進みます。',
    },
    summary: {
      title: 'ラウンド完了',
      subtitle: '同一問題の対戦リンクを共有できます',
      pointsLabel: '合計スコア',
      accuracyLabel: '正解率',
      timeLabel: '経過タイム',
      bestStreakLabel: '最大連続正解',
      hintsLabel: 'ヒント使用',
      comparisonTitle: '直接対決の比較',
      youLabel: 'あなた',
      rivalLabel: 'ライバル',
      outcomeWin: '勝利 — ライバルのスコアを上回りました！',
      outcomeTie: '完全な引き分け！',
      outcomeLoss: 'ライバルがリード — リマッチを送りますか？',
      shareWhatsApp: 'WhatsApp で挑戦を送る',
      copyChallengeLink: 'チャレンジリンクをコピー',
      sendRematchWhatsApp: 'WhatsApp でリマッチを送る',
      copyRematchLink: 'リマッチリンクをコピー',
      playNewRound: '新しいラウンドへ',
      printSummary: '結果を印刷',
      breakdownTitle: '問題の振り返りと解説',
      whatsAppTemplate:
        'LogicMathCue チャレンジ！{mode}（{difficulty}）で {seconds}秒・{score}点（正解 {correct}/{total}・連続 {streak}）を達成。同じ問題で勝負しよう： {url}',
      whatsAppRematchTemplate:
        'LogicMathCue リマッチ！あなたの問題で {seconds}秒・{score}点（{correct}/{total}）でした。次は私の新しいラウンドに挑戦して： {url}',
      freshChallengeTemplate:
        'この LogicMathCue ラウンド（{mode}・{difficulty}・{total}問）に勝てる？同じ問題に挑戦： {url}',
    },
    records: {
      title: 'ローカル記録・履歴・メモ',
      subtitle: 'ブラウザ内に100%保存 · JSON書き出しと印刷に対応',
      bestScore: 'ハイスコア',
      bestStreak: '最大連続正解',
      roundsPlayed: 'プレイ回数',
      accuracyRate: '通算正解率',
      historyTitle: '最近のラウンド',
      emptyHistory: 'ラウンドを完了するとスコアと秒数が記録されます。',
      notesTitle: '暗算テクニック＆戦略メモ',
      notesPlaceholder: '暗算のコツや数列ルール、友だちとの記録をメモ…',
      exportJson: 'JSON 書き出し',
      importJson: 'JSON 読み込み',
      importSuccess: 'JSON バックアップを読み込みました。',
      importError: '無効な JSON ファイルです。',
      printSheet: 'シートを印刷',
      clearData: '記録をリセット',
      confirmClear: 'リセット確定',
      cancelClear: 'キャンセル',
      vsRival: '対戦',
    },
    affiliate: {
      title: 'おすすめの論理パズル・暗算・集中アイテム',
      subtitle: 'Amazon.es で人気の頭脳パズル、タイマー、問題集',
      approxPricePrefix: '約',
      viewOnAmazon: 'Amazon.es で見る',
      disclosure:
        'アフィリエイト開示：Amazon アソシエイト（bastelar-21）として、LogicMathCue は適格販売により収入を得ています（追加費用はかかりません）。',
    },
    ads: {
      label: '広告',
    },
    guide: {
      title: '暗算スピード・論理推論・WhatsApp 対戦を上達させるコツ',
      intro:
        '短いタイムアタックを反復することで、読むだけの学習よりはるかに速く計算力と論理力が鍛えられます。',
      articles: [
        {
          title: '1. 電卓に頼らず暗算を速くする工夫',
          body: '2桁のかけ算は十の位と一の位に分解し、パーセントは 10% と 5% を基準に組み立て、平方の差 a² − b² = (a − b)(a + b) を活用します。',
        },
        {
          title: '2. 論理パズルと数列問題の解法ステップ',
          body: 'まず LogicMathSvg の図解を確認しましょう。順位は直線上に並べ、真偽問題では矛盾する2文を探し、数列は2段階の階差を調べます。',
        },
        {
          title: '3. サーバー不要の WhatsApp 対戦リンクの仕組み',
          body: '乱数シードとスコアが ?c= パラメータに格納されているため、リンクを開いた友だちのブラウザでもまったく同じ問題が再現されます。',
        },
        {
          title: '4. 連続正解を守りながらタイムを縮めるコツ',
          body: '連続正解ごとに +25点のボーナスが加算されます。迷ったときは小さなコストでヒントを使う方が結果的に高得点につながります。',
        },
      ],
      faqTitle: 'よくある質問',
      localNotice:
        '100% client-side mental math, logic riddle, and math puzzle challenge game. Challenges are encoded in the share link without a backend, and all scores and notes run locally in your browser without AI API calls.',
    },
    footer: {
      brandNote: 'LogicMathCue · 決定論的暗算・論理チャレンジアリーナ',
      canonicalNotice: '正規ドメイン：https://logicmathcue.bastelar.com',
    },
  },
};
