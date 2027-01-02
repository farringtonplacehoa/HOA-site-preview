// العربية catalog entry for the Farrington Place HOA site.
// Loaded before assets/translations.js.
(function (root) {
  const part = {
    label: 'العربية', locale: 'ar', direction: 'rtl',
    shared: {
      siteName: 'Farrington Place HOA',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      navHome: 'الرئيسية', navWelcome: 'ترحيب', navLetter: 'رسالة الرسوم', navFinancials: 'المالية', navDocuments: 'معلومات المجتمع', navContact: 'اتصل بنا',
      navPay: 'دفع الرسوم عبر الإنترنت',
      footerRights: 'جمعية مالكي المنازل في Farrington Place',
      langLabel: 'اللغة', primaryNav: 'التنقل الرئيسي', menuToggle: 'فتح أو إغلاق قائمة التنقل',
      translationNotice: 'تُرجم بعض نصوص هذا الموقع آليًا. يُرجى إخبارنا إذا بدت الترجمة غير صحيحة.',
      translationFeedback: 'الإبلاغ عن مشكلة في الترجمة',
      paymentMethodNames: {
        messenger: 'HOA Messenger',
        check: 'شيك',
        bank: 'الدفع المصرفي أو ACH'
      },
      paymentAddressNote: 'يُرجى إدخال عنوان منزلكم مع الدفع حتى نتمكن من تسجيله لمنزلكم.',
      onlinePaymentFeeNote: 'تضيف HOA Messenger رسومًا على المدفوعات عبر الإنترنت: بطاقة الائتمان أو الخصم \u2066{cardPercent}\u00A0+\u00A0{cardFixedFee}\u2069؛ الشيك الإلكتروني (ACH)\u00A0\u2066{echeckPercent}\u00A0+\u00A0{echeckFixedFee}\u2069. تُضاف هذه الرسوم إلى دفعتكم.',
      nextYearNote: 'ميزانية ورسالة رسوم {nextYear} قادمتان. ستُحدَّث هذه الصفحة عندما تصبحا جاهزتين.'
    },
    home: {
      pageTitle: 'Farrington Place HOA',
      heroKicker: 'كيتيرينغ',
      heroTitle: 'مرحبًا بكم في Farrington Place',
      heroText: 'نحن حي يضم {parcels} منزلًا. ابدأوا بحزمة الترحيب، واقرأوا أحدث رسالة رسوم، واطلعوا على مجلس الإدارة والمالية في مكان واحد.',
      payBtn: 'دفع الرسوم عبر الإنترنت', welcomeBtn: 'قراءة حزمة الترحيب لجمعية المالكين', letterBtn: 'عرض أحدث رسالة رسوم سنوية',
      duesCardTitle: 'رسوم عام {year}', duesCardPerHome: 'لكل منزل',
      duesCardDue: 'تُدفع بحلول {dueDate}', duesCardLate: 'رسوم تأخير قدرها {lateFee} إذا لم تُدفع الرسوم بحلول {lateFeeAfterDate}',
      duesCardPaid: 'دفعت {paid} من أصل {billed} منزل الرسوم كاملة',
      duesCardNote: 'طرق الدفع: {methods}. {addressNote}',
      tileLetterTitle: 'رسالة الرسوم', tileLetterText: 'ما تغطيه الرسوم وكيفية الدفع',
      tileFinTitle: 'المالية', tileFinText: 'الإيرادات والمصروفات لكل سنة',
      tileInfoTitle: 'معلومات المجتمع', tileInfoText: 'الإعلانات ومعلومات الدفع والسجلات',
      tileContactTitle: 'التواصل مع مجلس الإدارة', tileContactText: 'راسلونا بالبريد الإلكتروني أو البريدي',
      finPreviewKicker: 'المالية', finPreviewTitle: 'أين تذهب الرسوم',
      finPreviewText: 'الإيرادات والمصروفات في لمحة.',
      finPreviewLink: 'عرض جميع السنوات',
      finIncome: 'الإيرادات', finExpenses: 'المصروفات', finNet: 'الصافي',
      finNetHint: 'الإيرادات ناقص المصروفات',
      ctaTitle: 'لديكم أسئلة؟ تواصلوا مع مجلس الإدارة.',
      ctaText: 'أرسلوا لنا عنوان الشارع وما تحتاجون إليه. يمكننا المساعدة في الرسوم والمساحات المشتركة والسجلات.',
      contactLink: 'مراسلة مجلس الإدارة',
      boardLabel: 'مجلس الإدارة', boardValue: '{boardNames} يتوليان منصبَي الرئيسين المشاركين.',
      meetingLabel: 'الاجتماع السنوي', meetingValue: 'سيُحدَّد موعده في {nextYear}. ستُنشر هنا التاريخ والوقت والمكان عند تحديدهم.',
      spacesLabel: 'المساحات المشتركة', spacesValue: 'قطعة برج المياه في Farrington Drive ومنطقة دوران السيارات في نهاية Dunwoody Court.'
    },
    financials: {
      pageTitle: 'المالية — Farrington Place HOA',
      eyebrow: 'ملخص سنوي', title: 'أين تذهب الرسوم',
      intro: 'ملخص بسيط للأموال الداخلة والخارجة لكل سنة. جميع المبالغ بالدولار الأمريكي.',
      sourceNote: 'الأرقام مأخوذة من سجلات مجلس الإدارة السنوية. لديكم أسئلة؟ راسلونا على <a href="mailto:{email}">{email}</a>.',
      fallback: 'لا يمكن تحميل البيانات المالية الآن. يُرجى العودة لاحقًا أو مراسلتنا على <a href="mailto:{email}">{email}</a>.',
      paidInFull: 'دفعت {paid} من أصل {billed} منزل الرسوم كاملة',
      income: 'الإيرادات', totalExpenses: 'إجمالي المصروفات', expensesHeading: 'المصروفات حسب الفئة',
      net: 'الصافي', netHint: 'الإيرادات ناقص المصروفات',
      yearJumpLabel: 'الانتقال إلى سنة',
      categories: {
        commonArea: 'مصروفات المساحات المشتركة', misc: 'أخرى'
      },
      roundingNote: 'تُقرَّب مبالغ الفئات إلى أقرب دولار، لذلك قد تختلف عن المجموع بمقدار دولار واحد.'
    },
    annual: {
      eyebrow: 'رسالة الرسوم',
      pageTitle: 'رسالة الرسوم السنوية — Farrington Place HOA',
      backHome: 'العودة إلى الرئيسية', printBtn: 'طباعة هذه الرسالة', requestCopy: 'طلب نسخة',
      parcelTag: '{parcels} منزلًا · {location}', title: 'رسالة الرسوم السنوية',
      kpiDuesLabel: 'الرسوم السنوية', kpiDueLabel: 'موعد الاستحقاق', kpiLateLabel: 'رسوم التأخير', kpiParcelsLabel: 'المنازل',
      greeting: 'إلى الجيران الأعزاء،',
      paragraphs: [
        'رسوم عام {year} هي {amount} لكل منزل، وتُدفع بحلول {dueDate}. تُفرض رسوم تأخير قدرها {lateFee} إذا لم تُدفع الرسوم بحلول {lateFeeAfterDate}.',
        'تساهم رسوم منازلنا البالغ عددها {parcels} في تمويل قص العشب والصيانة العامة وتأمين المسؤولية لمساحتَينا المشتركتين.',
        'لا يمكن حل الجمعية أو تسليمها إلى المدينة. وإذا اضطر مجلس الإدارة إلى المتابعة القانونية للتحصيل، يدفع مالك المنزل تلك التكاليف.'
      ],
      finLinkHeading: 'المالية السنوية',
      finLinkText: 'اطلعوا على الإيرادات والمصروفات لكل سنة، وعدد المنازل التي دفعت الرسوم كاملة.',
      finLinkCta: 'عرض المالية',
      payHeading: 'طرق الدفع',
      payMethods: {
        messenger: 'HOA Messenger: ادفعوا عبر التطبيق. سجّلوا أو ادفعوا عبر الإنترنت باستخدام الأزرار أدناه.',
        check: 'شيك: أرسلوه بالبريد إلى {address}.',
        bank: 'الدفع المصرفي أو ACH: أرسلوه من مصرفكم.',
      },
      govHeading: 'المساحات المشتركة ومجلس الإدارة',
      govAreas: 'المساحات المشتركة: قطعة برج المياه في Farrington Drive ومنطقة دوران السيارات في نهاية Dunwoody Court.',
      govBoard: '{boardNames} يتوليان منصبَي الرئيسين المشاركين.',
      signoff: 'شكرًا لمساهمتكم في جعل Farrington Place مكانًا جيدًا للعيش،',
      signature: 'مجلس إدارة Farrington Place HOA',
      payCta: 'دفع الرسوم عبر الإنترنت', signupCta: 'التسجيل في HOA Messenger'
    },
    documents: {
      pageTitle: 'معلومات المجتمع — Farrington Place HOA',
      eyebrow: 'الإعلانات والسجلات', title: 'معلومات المجتمع',
      pageSub: 'الإعلانات ومعلومات الدفع والسجلات في مكان واحد. إذا كنتم بحاجة إلى شيء غير موجود هنا، راسلوا مجلس الإدارة واطلبوه.',
      readOnline: 'قراءة رسالة الرسوم', contactBoard: 'التواصل مع مجلس الإدارة', openMessenger: 'دفع الرسوم عبر الإنترنت',
      contactPrompt: 'هل تحتاجون إلى شيء آخر؟ راسلوا مجلس الإدارة.', contactBtn: 'مراسلة مجلس الإدارة',
      openPdf: 'فتح PDF',
      cityLink: 'زيارة موقع مدينة كيتيرينغ',
      docs: [
        { title: 'رسالة الرسوم السنوية لعام {year}', meta: '{letterMonthYear}', category: 'رسالة الرسوم', description: 'قيمة الرسوم وموعد الاستحقاق وطرق الدفع ورابط إلى المالية السنوية.', href: 'annualletter.html', ctaType: 'read' },
        { title: 'عهود جمعية الملاك', meta: 'PDF', category: 'وثائق حاكمة', description: 'العهود المسجلة لمنازل Farrington Place.', href: 'assets/documents/Farrington%20Place%20HOA%20covenants.pdf', ctaType: 'pdf' },
        { title: 'مخطط الحي', meta: 'PDF', category: 'وثائق حاكمة', description: 'المخطط المسجل لقطع أراضي Farrington Place والمساحات المشتركة.', href: 'assets/documents/Farrington%20Place%20Plat.pdf', ctaType: 'pdf' },
        { title: 'المدينة ترفض تحمّل مسؤوليات جمعية الملاك', meta: 'PDF', category: 'وثائق حاكمة', description: 'رسالة مدينة Kettering التي ترفض فيها تحمّل مسؤوليات الجمعية المتعلقة باحتجاز مياه الأمطار وصيانة المناطق المشتركة.', href: 'assets/documents/City%E2%80%99s%20Assumption%20of%20Farrington%20HOA%20Responsibilities.pdf', ctaType: 'pdf' },
        { title: 'دفع الرسوم عبر HOA Messenger', meta: 'متاح الآن', category: 'الرسوم', description: 'ادفعوا عبر الإنترنت أو أنشئوا حسابكم في HOA Messenger. {feeNote} أدخلوا عنوان الشارع مع الدفع.', href: '{payUrl}', ctaType: 'external', method: 'messenger' },
        { title: 'الدفع بالشيك', meta: 'متاح الآن', category: 'الرسوم', description: 'أرسلوا شيككم إلى {address}.', href: 'contact.html', ctaType: 'contact', method: 'check' },
        { title: 'بيع منزل أو طلب شركة ملكية', meta: 'عبر البريد الإلكتروني', category: 'البيع', description: 'راسلوا مجلس الإدارة عبر البريد الإلكتروني مع عنوان العقار للحصول على حالة رسوم القطعة. من المفيد ذكر تاريخ الإغلاق.', href: 'contact.html', ctaType: 'contact' },
        { title: 'الأسوار والسقائف والمسابح والإضافات', meta: 'مدينة كيتيرينغ', category: 'التصاريح والقواعد', description: 'تتبع التعديلات الخارجية الكبيرة قواعد تصاريح مدينة كيتيرينغ. وما تزال عهود جمعية الملاك أعلاه سارية. استشيروا المدينة قبل البدء.', href: '{cityConstructionUrl}', ctaType: 'city' },
        { title: 'محاضر الاجتماعات وسجلات أخرى', meta: 'عند الطلب', category: 'السجلات', description: 'لا تُنشر المحاضر وسجلات مجلس الإدارة الأخرى على الإنترنت. راسلوا مجلس الإدارة لطلب نسخة.', href: 'contact.html', ctaType: 'contact' }
      ]
    },
    contact: {
      pageTitle: 'اتصلوا بنا — Farrington Place HOA',
      eyebrow: 'اتصلوا بنا', title: 'تحدثوا مع مجلس الإدارة',
      sub: 'لديكم أسئلة عن الرسوم أو المساحات المشتركة أو السجلات؟ أرسلوا بريدًا إلكترونيًا إلى مجلس الإدارة. أدخلوا عنوان الشارع حتى نتمكن من العثور على منزلكم.',
      emailLabel: 'البريد الإلكتروني', emailBtn: 'مراسلة مجلس الإدارة',
      tipTitle: 'تفاصيل مفيدة', tipText: 'أخبرونا بعنوان الشارع وما تحتاجون إليه. إذا طلبتم سجلًا، فاذكروا اسم المستند أو السنة إن كنتم تعرفونها.',
      responseNote: 'يتابع هذا البريد أحد الجيران المتطوعين في جمعية الملاك. قد تختلف أوقات الرد، لكننا نحاول الرد خلال 24 ساعة.',
      duesLabel: 'دفع الرسوم', duesText: 'طرق الدفع: {methods}. {addressNote}', duesBtn: 'دفع الرسوم عبر الإنترنت',
      mailLabel: 'العنوان البريدي', mailNote: 'أرسلوا الشيكات والرسائل إلى هذا العنوان.',
      titleLabel: 'البيع أو شركة الملكية', titleText: 'راسلوا مجلس الإدارة عبر البريد الإلكتروني مع عنوان العقار للحصول على حالة رسوم القطعة. من المفيد ذكر تاريخ الإغلاق.'
    },
    welcome: {
      eyebrow: 'حزمة الترحيب',
      pageTitle: 'حزمة الترحيب — Farrington Place HOA',
      title: 'حزمة الترحيب في Farrington Place HOA',
      downloadHeading: 'تنزيل هذه الحزمة',
      letterHeading: 'رسالة الترحيب',
      greeting: 'عزيزي مالك المنزل،',
      letterParagraphs: [
        'مرحبًا بكم في Farrington Place. يسعدنا أن تكونوا بين جيراننا.',
        'تدير جمعية مالكي المنازل في Farrington Place (HOA) مجلسٌ صغير من الجيران. ويتولى المجلس التكاليف المشتركة التي تحافظ على جمال الحي. ويعتني كل مالك بمنزله وفنائه.',
        'هذه الحزمة دليل مختصر. تعرض لكم المعلومات الأساسية التي تحتاجون إليها أولًا.'
      ],
      duesHeading: 'الرسوم',
      duesBullets: [
        'تبلغ الرسوم <strong>{amount} لكل منزل لعام {year}</strong>.',
        'تُدفع الرسوم في <strong>{dueMonthDay}</strong> من كل عام.',
        'تُفرض <strong>رسوم تأخير قدرها {lateFee}</strong> إذا لم تُدفع الرسوم حتى نهاية شهر {lateFeeMonth}.',
        'تدفع الرسوم تكاليف المساحتين المشتركتين اللتين يتحمل المجتمع مسؤوليتهما. وتشمل التكاليف قص العشب والتسميد والتأمين وتكاليف البريد.'
      ],
      permitsHeading: 'التعديلات الخارجية والتصاريح',
      permitsText: 'تتبع التعديلات الخارجية الكبيرة والإضافات — الأسوار والسقائف والمسابح والأعمال المشابهة — قواعد تصاريح <strong>مدينة كيتيرينغ</strong>. ابدأوا بالمدينة: <a href="{cityConstructionUrl}" target="_blank" rel="noopener noreferrer">تصاريح البناء السكني</a> و<a href="{cityGuidesUrl}" target="_blank" rel="noopener noreferrer">ما إذا كنتم تحتاجون إلى تصريح</a>. إدارة التخطيط والتطوير بالمدينة: <span class="ltr-content">{cityPhone}</span> · <a href="mailto:{cityEmail}">{cityEmail}</a>. وما تزال عهود جمعية الملاك سارية — انظروا معلومات المجتمع.',
      stayHeading: 'ابقوا على تواصل',
      stayBullets: [
        'البريد الإلكتروني: <a href="mailto:{email}">{email}</a>',
        'البريد: {address}'
      ],
      basicsHeading: 'أساسيات يومية',
      basicsItems: [
        '<strong>القمامة وإعادة التدوير:</strong> صباح الثلاثاء، وأحيانًا في وقت مبكر جدًا — ضعوا الحاويات في الليلة السابقة.',
        '<strong>الوقوف في الشارع:</strong> مسموح به وفق قواعد مدينة كيتيرينغ.',
        '<strong>الإنترنت:</strong> تتوفر Spectrum وAltafiber، وتوشك AT&T Fiber على إكمال بنائها.'
      ],
      closing: 'مرحبًا بكم في الحي.',
      sincerely: 'مع التحية،',
      signoff: 'مجلس إدارة Farrington Place HOA',
      topHeading: 'أهم الأمور التي يجب معرفتها',
      topItems: [
        '<strong>تبلغ الرسوم {amount} لكل منزل لعام {year}.</strong> وتُدفع في {dueMonthDay} من كل عام.',
        '<strong>ادفعوا في الموعد.</strong> تُفرض رسوم تأخير قدرها {lateFee} إذا لم تُدفع الرسوم حتى نهاية شهر {lateFeeMonth}.',
        '<strong>يضم حيّنا {parcels} منزلًا.</strong>',
        '<strong>أنتم تعتنون بمنزلكم وفنائكم.</strong> وتتولى HOA التكاليف المشتركة.',
        '<strong>تدفع الرسوم تكاليف المساحتين المشتركتين.</strong> وتشمل التكاليف قص العشب والتسميد والتأمين وتكاليف البريد.',
        '<strong>استشيروا مدينة كيتيرينغ قبل الأعمال الخارجية.</strong> ويشمل ذلك السياج والسقائف والمسابح. واحصلوا على أي تصريح تطلبه المدينة.',
        '<strong>يدير HOA جيران من الحي.</strong> مجلس الإدارة صغير ويتكون من مالكي منازل هنا.',
        '<strong>مجلس الإدارة هنا للمساعدة.</strong> راسلونا بأي سؤال عن الرسوم أو الحي.',
        '<strong>احتفظوا بهذه الحزمة.</strong> فيها جهات الاتصال وخطوات الدفع التي ستحتاجون إليها.'
      ],
      neighborhoodHeading: 'الحي',
      mapAlt: 'خريطة Farrington Place تُظهر {parcels} قطعة منزلية على Farrington Drive وGlenn Abbey Drive وDunwoody Court، إضافة إلى مساحتين مشتركتين.',
      mapCaption: 'خريطة حي Farrington Place مع {parcels} قطعة منزلية ومساحتين مشتركتين.',
      mapEnlarge: 'عرض خريطة أكبر',
      neighborhoodParagraphs: [
        'يضم Farrington Place {parcels} منزلًا على Farrington Drive وGlenn Abbey Drive وDunwoody Court، قرب Wilmington Pike في كيتيرينغ.',
        'تملك HOA مساحتين مشتركتين وتعتني بهما. تقع إحداهما قرب Glenn Abbey Drive، وتقع الأخرى في نهاية Dunwoody Court. الأرقام على الخريطة هي أرقام قطع الأراضي في المقاطعة.'
      ],
      mapCredit: 'خطوط قطع الأراضي مأخوذة من بيانات قطع أراضي مدينة كيتيرينغ. الرسم ليس مسحًا قانونيًا.',
      contactsHeading: 'جهات الاتصال وطرق الدفع',
      boardHeading: 'مجلس الإدارة',
      boardName: 'الاسم',
      boardRole: 'الدور',
      roles: {
        coPresident: 'رئيس مشارك'
      },
      addressHeading: 'العنوان البريدي لجمعية HOA',
      emailHeading: 'البريد الإلكتروني',
      payHeading: 'طرق دفع الرسوم',
      payMethods: {
        messenger: 'HOA Messenger. ادفعوا عبر التطبيق: <a href="{payUrl}">دفع الرسوم عبر الإنترنت</a> أو <a href="{signupUrl}">التسجيل في HOA Messenger</a>.',
        check: 'شيك. أرسلوه بالبريد إلى صندوق البريد أعلاه.',
        bank: 'الدفع المصرفي أو ACH. أرسلوه من مصرفكم.',
      }
    },
    notFound: {
      pageTitle: 'الصفحة غير موجودة — Farrington Place HOA', eyebrow: 'الصفحة غير موجودة', title: 'لم نتمكن من العثور على تلك الصفحة',
      text: 'قد يكون الرابط قديمًا أو مكتوبًا بشكل خاطئ. عودوا إلى الصفحة الرئيسية، أو راسلوا مجلس الإدارة عبر البريد الإلكتروني وسنساعدكم في العثور على ما تحتاجونه.',
      homeBtn: 'العودة إلى الصفحة الرئيسية', contactBtn: 'مراسلة مجلس الإدارة'
    }
  };
  root.HOA_TRANSLATION_PARTS = root.HOA_TRANSLATION_PARTS || {};
  root.HOA_TRANSLATION_PARTS.ar = part;
  if (typeof module !== 'undefined' && module.exports) module.exports = part;
})(typeof window !== 'undefined' ? window : globalThis);
