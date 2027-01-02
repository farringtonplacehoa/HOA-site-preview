// Kiswahili catalog entry for the Farrington Place HOA site.
// Loaded before assets/translations.js.
(function (root) {
  const part = {
    label: 'Kiswahili', locale: 'sw-KE', direction: 'ltr',
    shared: {
      siteName: 'Farrington Place HOA',
      skipToContent: 'Nenda kwenye maudhui makuu',
      navHome: 'Mwanzo', navWelcome: 'Karibu', navLetter: 'Barua ya ada', navFinancials: 'Fedha', navDocuments: 'Taarifa za jamii', navContact: 'Mawasiliano',
      navPay: 'Lipa ada mtandaoni',
      footerRights: 'Chama cha Wamiliki wa Nyumba cha Farrington Place',
      langLabel: 'Lugha', primaryNav: 'Urambazaji mkuu', menuToggle: 'Fungua au funga menyu',
      translationNotice: 'Baadhi ya maandishi kwenye tovuti hii yametafsiriwa na kompyuta. Tafadhali tuambie ikiwa tafsiri inaonekana si sahihi.',
      translationFeedback: 'Ripoti tatizo la tafsiri',
      paymentMethodNames: {
        messenger: 'HOA Messenger',
        check: 'Hundi',
        bank: 'Malipo ya benki au ACH'
      },
      paymentAddressNote: 'Tafadhali andika anwani ya nyumba yako pamoja na malipo ili tuweze kuiandikia nyumba yako.',
      onlinePaymentFeeNote: 'HOA Messenger huongeza ada kwenye malipo ya mtandaoni: kadi ya mkopo au ya debit {cardPercent}\u00A0+\u00A0{cardFixedFee}; hundi ya kielektroniki (ACH)\u00A0{echeckPercent}\u00A0+\u00A0{echeckFixedFee}. Ada hiyo huongezwa kwenye malipo yako.',
      nextYearNote: 'Bajeti na barua ya ada ya {nextYear} vinakuja. Ukurasa huu utasasiswa vitakapokuwa tayari.'
    },
    home: {
      pageTitle: 'Farrington Place HOA',
      heroKicker: 'Kettering',
      heroTitle: 'Karibu Farrington Place',
      heroText: 'Sisi ni jamii ya nyumba {parcels}. Anza na kifurushi chetu cha kukaribisha, soma barua ya ada ya hivi karibuni, na uone uongozi na fedha mahali pamoja.',
      payBtn: 'Lipa ada mtandaoni', welcomeBtn: 'Soma kifurushi cha kukaribisha cha HOA', letterBtn: 'Tazama barua ya ada ya mwaka ya hivi karibuni',
      duesCardTitle: 'Ada ya {year}', duesCardPerHome: 'kwa kila nyumba',
      duesCardDue: 'Inalipwa kufikia {dueDate}', duesCardLate: 'Ada ya kuchelewa ya {lateFee} ikiwa haitalipwa kufikia {lateFeeAfterDate}',
      duesCardPaid: 'Nyumba {paid} kati ya {billed} zililipa ada kamili',
      duesCardNote: 'Njia za kulipa: {methods}. {addressNote}',
      tileLetterTitle: 'Barua ya ada', tileLetterText: 'Ada zinalipia nini na jinsi ya kulipa',
      tileFinTitle: 'Fedha', tileFinText: 'Mapato na matumizi ya kila mwaka',
      tileInfoTitle: 'Taarifa za jamii', tileInfoText: 'Matangazo, maelezo ya malipo na kumbukumbu',
      tileContactTitle: 'Wasiliana na uongozi', tileContactText: 'Tuma barua pepe au barua',
      finPreviewKicker: 'Fedha', finPreviewTitle: 'Ada zinaenda wapi',
      finPreviewText: 'Mapato na matumizi kwa muhtasari.',
      finPreviewLink: 'Tazama miaka yote',
      finIncome: 'Mapato', finExpenses: 'Matumizi', finNet: 'Kilichobaki',
      finNetHint: 'Mapato kutoa matumizi',
      ctaTitle: 'Una swali? Zungumza na uongozi.',
      ctaText: 'Tutumie anwani ya mtaa wako na unachohitaji. Tunaweza kusaidia kuhusu ada, maeneo ya pamoja na kumbukumbu.',
      contactLink: 'Tuma barua pepe kwa uongozi',
      boardLabel: 'Uongozi', boardValue: '{boardNames} ni wenyekiti-wenza.',
      meetingLabel: 'Mkutano wa mwaka', meetingValue: 'Utapangwa mwaka {nextYear}. Tarehe, muda na mahali vitawekwa hapa vitakapopangwa.',
      spacesLabel: 'Maeneo ya pamoja', spacesValue: 'Eneo la mnara wa maji kwenye Farrington Drive na eneo la kugeuzia magari mwishoni mwa Dunwoody Court.'
    },
    financials: {
      pageTitle: 'Fedha — Farrington Place HOA',
      eyebrow: 'Muhtasari wa mwaka', title: 'Ada zinaenda wapi',
      intro: 'Muhtasari rahisi wa fedha zinazoingia na zinazotoka kwa kila mwaka. Kiasi chote ni kwa dola za Marekani.',
      sourceNote: 'Namba zinatoka kwenye kumbukumbu za mwaka za uongozi. Una swali? Tuma barua pepe kwa <a href="mailto:{email}">{email}</a>.',
      fallback: 'Taarifa za fedha hazipatikani kwa sasa. Angalia tena baadaye au tuma barua pepe kwa <a href="mailto:{email}">{email}</a>.',
      paidInFull: 'Nyumba {paid} kati ya {billed} zililipa ada kamili',
      income: 'Mapato', totalExpenses: 'Jumla ya matumizi', expensesHeading: 'Matumizi kwa kategoria',
      net: 'Jumla iliyobaki', netHint: 'Mapato kutoa matumizi',
      yearJumpLabel: 'Nenda kwa mwaka',
      categories: {
        commonArea: 'Gharama za maeneo ya pamoja', misc: 'Mengine'
      },
      roundingNote: 'Kiasi cha kila kundi kimezungushwa hadi dola nzima, kwa hiyo kinaweza kutofautiana na jumla kwa dola moja.'
    },
    annual: {
      eyebrow: 'Barua ya ada',
      pageTitle: 'Barua ya ada ya mwaka — Farrington Place HOA',
      backHome: 'Rudi mwanzo', printBtn: 'Chapisha barua hii', requestCopy: 'Omba nakala',
      parcelTag: 'Nyumba {parcels} · {location}', title: 'Barua ya ada ya mwaka',
      kpiDuesLabel: 'Ada ya mwaka', kpiDueLabel: 'Tarehe ya mwisho', kpiLateLabel: 'Ada ya kuchelewa', kpiParcelsLabel: 'Nyumba',
      greeting: 'Wapendwa majirani,',
      paragraphs: [
        'Ada ya {year} ni {amount} kwa kila nyumba, inalipwa kufikia {dueDate}. Ada ya kuchelewa ya {lateFee} hutozwa ikiwa ada haitalipwa kufikia {lateFeeAfterDate}.',
        'Ada kutoka kwa nyumba zetu {parcels} hulipia kukata nyasi, matengenezo ya jumla, na bima ya dhima kwa maeneo yetu mawili ya pamoja.',
        'Chama hakiwezi kuvunjwa au kuhamishiwa kwa jiji. Ikiwa uongozi utalazimika kufuata ukusanyaji wa kisheria, mwenye nyumba hulipa gharama hizo.'
      ],
      finLinkHeading: 'Fedha za mwaka',
      finLinkText: 'Tazama mapato na matumizi ya kila mwaka, na nyumba ngapi zililipa ada kamili.',
      finLinkCta: 'Tazama fedha',
      payHeading: 'Jinsi ya kulipa',
      payMethods: {
        messenger: 'HOA Messenger: lipa kupitia programu. Jisajili au lipa mtandaoni kwa vitufe vilivyo hapa chini.',
        check: 'Hundi: itume kwa posta kwa {address}.',
        bank: 'Malipo ya benki au ACH: tuma kutoka benki yako.',
      },
      govHeading: 'Maeneo ya pamoja na uongozi',
      govAreas: 'Maeneo ya pamoja: eneo la mnara wa maji kwenye Farrington Drive na eneo la kugeuzia magari mwishoni mwa Dunwoody Court.',
      govBoard: '{boardNames} ni wenyekiti-wenza.',
      signoff: 'Asante kwa kusaidia Farrington Place kuwa mahali pazuri pa kuishi,',
      signature: 'Uongozi wa Farrington Place HOA',
      payCta: 'Lipa ada mtandaoni', signupCta: 'Jisajili kwenye HOA Messenger'
    },
    documents: {
      pageTitle: 'Taarifa za jamii — Farrington Place HOA',
      eyebrow: 'Matangazo na kumbukumbu', title: 'Taarifa za jamii',
      pageSub: 'Matangazo, maelezo ya malipo na kumbukumbu mahali pamoja. Ikiwa unahitaji kitu ambacho hakipo hapa, tuma barua pepe kwa uongozi na uombe.',
      readOnline: 'Soma barua ya ada', contactBoard: 'Wasiliana na uongozi', openMessenger: 'Lipa ada mtandaoni',
      contactPrompt: 'Unahitaji kitu kingine? Tuma barua pepe kwa uongozi.', contactBtn: 'Tuma barua pepe kwa uongozi',
      openPdf: 'Fungua PDF',
      cityLink: 'Tembelea tovuti ya Jiji la Kettering',
      docs: [
        { title: 'Barua ya ada ya mwaka {year}', meta: '{letterMonthYear}', category: 'Barua ya ada', description: 'Kiasi cha ada, tarehe ya mwisho, njia za kulipa, na kiungo cha fedha za mwaka.', href: 'annualletter.html', ctaType: 'read' },
        { title: 'Mikataba ya HOA', meta: 'PDF', category: 'Hati za uongozi', description: 'Mikataba iliyosajiliwa ya nyumba za Farrington Place.', href: 'assets/documents/Farrington%20Place%20HOA%20covenants.pdf', ctaType: 'pdf' },
        { title: 'Ramani ya viwanja vya jamii', meta: 'PDF', category: 'Hati za uongozi', description: 'Ramani iliyosajiliwa ya viwanja na maeneo ya pamoja ya Farrington Place.', href: 'assets/documents/Farrington%20Place%20Plat.pdf', ctaType: 'pdf' },
        { title: 'Jiji linakataa kuchukua majukumu ya HOA', meta: 'PDF', category: 'Hati za uongozi', description: 'Barua ya Jiji la Kettering ikikataa kuchukua majukumu ya chama kuhusu uhifadhi wa maji ya mvua na utunzaji wa maeneo ya pamoja.', href: 'assets/documents/City%E2%80%99s%20Assumption%20of%20Farrington%20HOA%20Responsibilities.pdf', ctaType: 'pdf' },
        { title: 'Lipa ada kwa HOA Messenger', meta: 'Inapatikana sasa', category: 'Ada', description: 'Lipa mtandaoni au fungua akaunti yako ya HOA Messenger. {feeNote} Jumuisha anwani ya mtaa wako na malipo.', href: '{payUrl}', ctaType: 'external', method: 'messenger' },
        { title: 'Lipa kwa hundi', meta: 'Inapatikana sasa', category: 'Ada', description: 'Tuma hundi yako kwa {address}.', href: 'contact.html', ctaType: 'contact', method: 'check' },
        { title: 'Kuuza nyumba au ombi la kampuni ya hati', meta: 'Kwa barua pepe', category: 'Kuuza', description: 'Tuma barua pepe kwa uongozi ukiwa na anwani ya mali ili kupata hali ya ada ya kiwanja. Kujumuisha tarehe ya kufunga mauzo husaidia.', href: 'contact.html', ctaType: 'contact' },
        { title: 'Uzio, vibanda, mabwawa na nyongeza', meta: 'Jiji la Kettering', category: 'Vibali na sheria', description: 'Mabadiliko makubwa ya nje hufuata sheria za vibali za Jiji la Kettering. Mikataba ya HOA hapo juu bado inatumika. Uliza jiji kabla ya kuanza.', href: '{cityConstructionUrl}', ctaType: 'city' },
        { title: 'Kumbukumbu za mikutano na nyaraka nyingine', meta: 'Kwa ombi', category: 'Kumbukumbu', description: 'Kumbukumbu za mikutano na nyaraka nyingine za uongozi hazijawekwa mtandaoni. Tuma barua pepe kwa uongozi kuomba nakala.', href: 'contact.html', ctaType: 'contact' }
      ]
    },
    contact: {
      pageTitle: 'Mawasiliano — Farrington Place HOA',
      eyebrow: 'Mawasiliano', title: 'Zungumza na uongozi',
      sub: 'Una swali kuhusu ada, maeneo ya pamoja au kumbukumbu? Tuma barua pepe kwa uongozi. Jumuisha anwani ya mtaa wako ili tuweze kupata nyumba yako.',
      emailLabel: 'Barua pepe', emailBtn: 'Tuma barua pepe kwa uongozi',
      tipTitle: 'Maelezo muhimu', tipText: 'Tuambie anwani ya mtaa wako na unachohitaji. Ikiwa unaomba kumbukumbu, taja hati au mwaka ikiwa unajua.',
      responseNote: 'Barua pepe hii hukaguliwa na jirani anayejitolea katika HOA. Muda wa kujibu unaweza kutofautiana, lakini tunajaribu kujibu ndani ya saa 24.',
      duesLabel: 'Lipa ada', duesText: 'Njia za kulipa: {methods}. {addressNote}', duesBtn: 'Lipa ada mtandaoni',
      mailLabel: 'Anwani ya posta', mailNote: 'Tuma hundi na barua hapa.',
      titleLabel: 'Kuuza au kampuni ya hati', titleText: 'Tuma barua pepe kwa uongozi ukiwa na anwani ya mali ili kupata hali ya ada ya kiwanja. Kujumuisha tarehe ya kufunga mauzo husaidia.'
    },
    welcome: {
      eyebrow: 'Kifurushi cha kukaribisha',
      pageTitle: 'Kifurushi cha kukaribisha — Farrington Place HOA',
      title: 'Kifurushi cha Kukaribisha cha Farrington Place HOA',
      downloadHeading: 'Pakua kifurushi hiki',
      letterHeading: 'Barua ya kukaribisha',
      greeting: 'Mpendwa Mmiliki,',
      letterParagraphs: [
        'Karibu Farrington Place. Tunafurahi kuwa nawe katika jamii hii.',
        'Chama cha Wamiliki wa Nyumba cha Farrington Place (HOA) kinaongozwa na uongozi mdogo wa majirani. Kinajishughulisha na gharama za pamoja zinazoweka jamii yetu katika hali nzuri. Kila mmiliki hutunza nyumba yake na ua wake.',
        'Kifurushi hiki ni mwongozo mfupi. Kinakupa taarifa muhimu kwanza.'
      ],
      duesHeading: 'Ada',
      duesBullets: [
        'Ada ni <strong>{amount} kwa kila nyumba kwa {year}</strong>.',
        'Ada inalipwa <strong>{dueMonthDay}</strong> kila mwaka.',
        '<strong>Ada ya kuchelewa ya {lateFee}</strong> hutozwa ikiwa ada haitalipwa kufikia mwisho wa {lateFeeMonth}.',
        'Ada hulipia maeneo mawili ya pamoja ambayo jamii inawajibika nayo. Gharama zinajumuisha kukata nyasi, kurutubisha, bima na gharama za posta.'
      ],
      permitsHeading: 'Mabadiliko ya nje na vibali',
      permitsText: 'Mabadiliko makubwa ya nje na nyongeza — uzio, vibanda, mabwawa na kazi kama hizo — hufuata sheria za vibali za <strong>Jiji la Kettering</strong>. Anza na jiji: <a href="{cityConstructionUrl}" target="_blank" rel="noopener noreferrer">vibali vya ujenzi wa makazi</a> na <a href="{cityGuidesUrl}" target="_blank" rel="noopener noreferrer">kama unahitaji kibali</a>. Mipango na Maendeleo ya Jiji: <span class="ltr-content">{cityPhone}</span> · <a href="mailto:{cityEmail}">{cityEmail}</a>. Mikataba ya HOA bado inatumika — tazama Taarifa za jamii.',
      stayHeading: 'Wasiliana nasi',
      stayBullets: [
        'Barua pepe: <a href="mailto:{email}">{email}</a>',
        'Barua: {address}'
      ],
      basicsHeading: 'Mambo ya kila siku',
      basicsItems: [
        '<strong>Taka na urejelezaji:</strong> Jumanne asubuhi, wakati mwingine mapema sana — toa mapipa usiku uliotangulia.',
        '<strong>Kuegesha barabarani:</strong> kunaruhusiwa kwa sheria za Jiji la Kettering.',
        '<strong>Intaneti:</strong> Spectrum na Altafiber zinapatikana, na AT&T Fiber inakamilisha ujenzi wake.'
      ],
      closing: 'Karibu katika jamii.',
      sincerely: 'Kwa heshima,',
      signoff: 'Uongozi wa Farrington Place HOA',
      topHeading: 'Mambo muhimu ya kujua',
      topItems: [
        '<strong>Ada ni {amount} kwa kila nyumba kwa {year}.</strong> Inalipwa {dueMonthDay} kila mwaka.',
        '<strong>Lipa kwa wakati.</strong> Ada ya kuchelewa ya {lateFee} hutozwa ikiwa ada haitalipwa kufikia mwisho wa {lateFeeMonth}.',
        '<strong>Jamii yetu ina nyumba {parcels}.</strong>',
        '<strong>Wewe hutunza nyumba yako na ua wako.</strong> HOA hushughulikia gharama za pamoja.',
        '<strong>Ada hulipia maeneo mawili ya pamoja.</strong> Gharama zinajumuisha kukata nyasi, kurutubisha, bima na gharama za posta.',
        '<strong>Uliza Jiji la Kettering kabla ya kufanya kazi ya nje.</strong> Hii inajumuisha ua, vibanda na mabwawa. Pata kibali chochote kinachohitajika na jiji.',
        '<strong>HOA inaongozwa na majirani.</strong> Uongozi ni mdogo na unaundwa na wamiliki wa nyumba hapa.',
        '<strong>Uongozi uko hapa kusaidia.</strong> Tuma barua pepe kwa swali lolote kuhusu ada au jamii.',
        '<strong>Hifadhi kifurushi hiki.</strong> Kina anwani za mawasiliano na hatua za malipo utakazohitaji.'
      ],
      neighborhoodHeading: 'Jamii',
      mapAlt: 'Ramani ya Farrington Place inayoonyesha viwanja {parcels} vya nyumba kwenye Farrington Drive, Glenn Abbey Drive na Dunwoody Court, pamoja na maeneo mawili ya pamoja.',
      mapCaption: 'Ramani ya jamii ya Farrington Place yenye viwanja {parcels} vya nyumba na maeneo mawili ya pamoja.',
      mapEnlarge: 'Tazama ramani kubwa zaidi',
      neighborhoodParagraphs: [
        'Farrington Place ina nyumba {parcels} kwenye Farrington Drive, Glenn Abbey Drive na Dunwoody Court, karibu na Wilmington Pike huko Kettering.',
        'HOA inamiliki na kutunza maeneo mawili ya pamoja. Moja liko karibu na Glenn Abbey Drive. Lingine liko mwisho wa Dunwoody Court. Nambari kwenye ramani ni nambari za viwanja za kaunti.'
      ],
      mapCredit: 'Mistari ya viwanja imetoka kwa data ya viwanja ya Jiji la Kettering. Mchoro si upimaji wa kisheria.',
      contactsHeading: 'Mawasiliano na jinsi ya kulipa',
      boardHeading: 'Uongozi',
      boardName: 'Jina',
      boardRole: 'Wadhifa',
      roles: {
        coPresident: 'Mwenyekiti-mwenza'
      },
      addressHeading: 'Anwani ya posta ya HOA',
      emailHeading: 'Barua pepe',
      payHeading: 'Njia za kulipa ada',
      payMethods: {
        messenger: 'HOA Messenger. Lipa kupitia programu: <a href="{payUrl}">Lipa ada mtandaoni</a> au <a href="{signupUrl}">Jisajili kwenye HOA Messenger</a>.',
        check: 'Hundi. Ituma kwa posta kwenye sanduku la posta lililo juu.',
        bank: 'Malipo ya benki au ACH. Tuma kutoka benki yako.',
      }
    },
    notFound: {
      pageTitle: 'Ukurasa haukupatikana — Farrington Place HOA', eyebrow: 'Ukurasa haukupatikana', title: 'Hatukuweza kupata ukurasa huo',
      text: 'Kiungo kinaweza kuwa cha zamani au kimeandikwa vibaya. Rudi nyumbani, au tuma barua pepe kwa uongozi na tutakusaidia kupata unachohitaji.',
      homeBtn: 'Rudi nyumbani', contactBtn: 'Tuma barua pepe kwa uongozi'
    }
  };
  root.HOA_TRANSLATION_PARTS = root.HOA_TRANSLATION_PARTS || {};
  root.HOA_TRANSLATION_PARTS.sw = part;
  if (typeof module !== 'undefined' && module.exports) module.exports = part;
})(typeof window !== 'undefined' ? window : globalThis);
