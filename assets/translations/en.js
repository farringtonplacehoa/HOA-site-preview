// English catalog entry for the Farrington Place HOA site.
// Loaded before assets/translations.js.
(function (root) {
  const part = {
    label: 'English', locale: 'en-US', direction: 'ltr',
    shared: {
      siteName: 'Farrington Place HOA',
      skipToContent: 'Skip to main content',
      navHome: 'Home', navWelcome: 'Welcome', navLetter: 'Dues letter', navFinancials: 'Financials', navDocuments: 'Community info', navContact: 'Contact',
      navPay: 'Pay dues online',
      footerRights: 'Farrington Place Homeowners Association',
      langLabel: 'Language', primaryNav: 'Main navigation', menuToggle: 'Open or close the menu',
      translationNotice: 'Some text on this site is translated by computer. Please tell us if a translation looks wrong.',
      translationFeedback: 'Report a translation problem',
      paymentMethodNames: {
        messenger: 'HOA Messenger',
        check: 'Check',
        bank: 'Bank bill pay or ACH'
      },
      paymentAddressNote: 'Please include your house address with your payment so we can credit it to your home.',
      onlinePaymentFeeNote: 'HOA Messenger adds a fee to online payments: credit or debit card {cardPercent}\u00A0+\u00A0{cardFixedFee}; eCheck (ACH)\u00A0{echeckPercent}\u00A0+\u00A0{echeckFixedFee}. The fee is added to your payment.',
      nextYearNote: 'The {nextYear} budget and dues letter are coming. This page will be updated when they are ready.'
    },
    home: {
      pageTitle: 'Farrington Place HOA',
      heroKicker: 'Kettering',
      heroTitle: 'Welcome to Farrington Place',
      heroText: 'We are a neighborhood of {parcels} homes. Start with our Welcome Package, read the latest dues letter, and see the board and financials in one place.',
      payBtn: 'Pay dues online', welcomeBtn: 'Read the HOA Welcome Package', letterBtn: 'See the latest annual dues letter',
      duesCardTitle: 'Dues for {year}', duesCardPerHome: 'per home',
      duesCardDue: 'Due {dueDate}', duesCardLate: '{lateFee} late fee if not paid by {lateFeeAfterDate}',
      duesCardPaid: '{paid} of {billed} parcels paid in full',
      duesCardNote: 'Ways to pay: {methods}. {addressNote}',
      tileLetterTitle: 'Dues letter', tileLetterText: 'What dues pay for and how to pay',
      tileFinTitle: 'Financials', tileFinText: 'Income and spending for each year',
      tileInfoTitle: 'Community info', tileInfoText: 'Notices, payment details, and records',
      tileContactTitle: 'Contact the board', tileContactText: 'Email or mail us',
      finPreviewKicker: 'Financials', finPreviewTitle: 'Where the dues go',
      finPreviewText: 'Money in and money out at a glance.',
      finPreviewLink: 'See every year',
      finIncome: 'Money in', finExpenses: 'Money out', finNet: 'Net',
      finNetHint: 'Income minus expenses',
      ctaTitle: 'Questions? Talk to the board.',
      ctaText: 'Email us your street address and what you need. We can help with dues, shared spaces, and records.',
      contactLink: 'Email the board',
      boardLabel: 'Board', boardValue: '{boardNames} serve as Co-Presidents.',
      meetingLabel: 'Annual meeting', meetingValue: 'To be scheduled in {nextYear}. The date, time, and location will be posted here when set.',
      spacesLabel: 'Shared spaces', spacesValue: 'The water tower parcel on Farrington Drive and the turnaround at the end of Dunwoody Court.'
    },
    financials: {
      pageTitle: 'Financials — Farrington Place HOA',
      eyebrow: 'Yearly summary', title: 'Where the dues go',
      intro: 'A simple summary of money in and money out for each year. All amounts are in US dollars.',
      sourceNote: "Figures come from the board's yearly records. Questions? Email <a href=\"mailto:{email}\">{email}</a>.",
      fallback: 'The financial data cannot load right now. Check back later or email <a href=\"mailto:{email}\">{email}</a>.',
      paidInFull: '{paid} of {billed} parcels paid in full',
      income: 'Income', totalExpenses: 'Total expenses', expensesHeading: 'Expenses by category',
      net: 'Net', netHint: 'Income minus expenses',
      yearJumpLabel: 'Jump to a year',
      categories: {
        commonArea: 'Common Area Expenses', misc: 'Other'
      },
      roundingNote: 'Category amounts are rounded to whole dollars, so they may differ from the total by a dollar.'
    },
    annual: {
      eyebrow: 'Dues letter',
      pageTitle: 'Dues letter — Farrington Place HOA',
      backHome: 'Back to home', printBtn: 'Print this letter', requestCopy: 'Request a copy',
      parcelTag: '{parcels} homes · {location}', title: 'Annual dues letter',
      kpiDuesLabel: 'Annual dues', kpiDueLabel: 'Due date', kpiLateLabel: 'Late fee', kpiParcelsLabel: 'Homes',
      greeting: 'Dear neighbors,',
      paragraphs: [
        'Dues for {year} are {amount} per home, due {dueDate}. A {lateFee} late fee applies if dues are not paid by {lateFeeAfterDate}.',
        'Dues from our {parcels} homes pay for lawn care, general upkeep, and liability insurance for our two shared spaces.',
        'The association cannot be dissolved or handed over to the city. If the board has to pursue legal collection, the homeowner pays those costs.'
      ],
      finLinkHeading: 'Yearly financials',
      finLinkText: 'See the income and spending for each year, and how many homes paid in full.',
      finLinkCta: 'View financials',
      payHeading: 'How to pay',
      payMethods: {
        messenger: 'HOA Messenger: pay through the app. Sign up or pay online with the buttons below.',
        check: 'Check: mail it to {address}.',
        bank: 'Bank bill pay or ACH: send it from your bank.',
      },
      govHeading: 'Shared spaces & board',
      govAreas: 'Shared spaces: the water tower parcel on Farrington Drive and the turnaround at the end of Dunwoody Court.',
      govBoard: '{boardNames} serve as Co-Presidents.',
      signoff: 'Thank you for helping make Farrington Place a good place to live,',
      signature: 'Farrington Place HOA Board',
      payCta: 'Pay dues online', signupCta: 'Sign up for HOA Messenger'
    },
    documents: {
      pageTitle: 'Community info — Farrington Place HOA',
      eyebrow: 'Notices & records', title: 'Community info',
      pageSub: 'Notices, payment details, and records in one place. If you need something that is not here, email the board and ask.',
      readOnline: 'Read the dues letter', contactBoard: 'Contact the board', openMessenger: 'Pay dues online',
      contactPrompt: 'Need something else? Email the board.', contactBtn: 'Email the board',
      openPdf: 'Open PDF',
      cityLink: 'Visit the City of Kettering site',
      docs: [
        { title: '{year} annual dues letter', meta: '{letterMonthYear}', category: 'Dues letter', description: 'The dues amount, due date, ways to pay, and a link to yearly financials.', href: 'annualletter.html', ctaType: 'read' },
        { title: 'HOA covenants', meta: 'PDF', category: 'Governing documents', description: 'The recorded covenants for Farrington Place homes.', href: 'assets/documents/Farrington%20Place%20HOA%20covenants.pdf', ctaType: 'pdf' },
        { title: 'Neighborhood plat', meta: 'PDF', category: 'Governing documents', description: 'The recorded plat map of Farrington Place lots and common areas.', href: 'assets/documents/Farrington%20Place%20Plat.pdf', ctaType: 'pdf' },
        { title: 'City declines to assume HOA responsibilities', meta: 'PDF', category: 'Governing documents', description: 'The City of Kettering letter declining to assume the Association’s responsibilities for storm water detention and common-area maintenance.', href: 'assets/documents/City%E2%80%99s%20Assumption%20of%20Farrington%20HOA%20Responsibilities.pdf', ctaType: 'pdf' },
        { title: 'Pay dues with HOA Messenger', meta: 'Available now', category: 'Dues', description: 'Pay online or create your HOA Messenger account. {feeNote} Include your street address with your payment.', href: '{payUrl}', ctaType: 'external', method: 'messenger' },
        { title: 'Pay by check', meta: 'Available now', category: 'Dues', description: 'Mail your check to {address}.', href: 'contact.html', ctaType: 'contact', method: 'check' },
        { title: 'Selling a home or title company request', meta: 'By email', category: 'Selling', description: 'Email the board with the property address to get the dues status for a parcel. Including the closing date is helpful.', href: 'contact.html', ctaType: 'contact' },
        { title: 'Fences, sheds, pools & additions', meta: 'City of Kettering', category: 'Permits & rules', description: 'Major exterior changes follow City of Kettering permit rules. The HOA covenants above still apply. Check with the city before you start.', href: '{cityConstructionUrl}', ctaType: 'city' },
        { title: 'Meeting minutes & other records', meta: 'By request', category: 'Records', description: 'Minutes and other board records are not posted online. Email the board to ask for a copy.', href: 'contact.html', ctaType: 'contact' }
      ]
    },
    contact: {
      pageTitle: 'Contact — Farrington Place HOA',
      eyebrow: 'Contact', title: 'Talk to the board',
      sub: 'Questions about dues, shared spaces, or records? Send the board an email. Include your street address so we can find your home.',
      emailLabel: 'Email', emailBtn: 'Email the board',
      tipTitle: 'Helpful details', tipText: 'Tell us your street address and what you need. If you are asking for a record, name the document or the year if you know it.',
      responseNote: 'This inbox is checked by a fellow community member who volunteers with the HOA. Response times may vary, but we try to reply within 24 hours.',
      duesLabel: 'Pay dues', duesText: 'Ways to pay: {methods}. {addressNote}', duesBtn: 'Pay dues online',
      mailLabel: 'Mailing address', mailNote: 'Mail checks and letters here.',
      titleLabel: 'Selling or title company', titleText: 'Email the board with the property address to get the dues status for a parcel. Including the closing date is helpful.'
    },
    welcome: {
      eyebrow: 'Welcome Package',
      pageTitle: 'Welcome Package — Farrington Place HOA',
      title: 'Farrington Place HOA Welcome Package',
      downloadHeading: 'Download this Welcome Package',
      letterHeading: 'Welcome Letter',
      greeting: 'Dear Homeowner,',
      letterParagraphs: [
        'Welcome to Farrington Place. We are glad to have you in the neighborhood.',
        'The Farrington Place Homeowners Association (HOA) is run by a small board of neighbors. It cares for shared costs that keep our neighborhood in good shape. Each homeowner takes care of their own home and yard.',
        'This Welcome Package is a short guide. It gives you the facts you need first.'
      ],
      duesHeading: 'Dues',
      duesBullets: [
        'Dues are <strong>{amount} per house for {year}</strong>.',
        'Dues are due <strong>{dueMonthDay}</strong> each year.',
        'A <strong>{lateFee} late fee</strong> applies if dues are not paid by the end of {lateFeeMonth}.',
        'Dues pay for the two common spaces the community is responsible for. Costs include mowing, fertilization, insurance, and mail costs.'
      ],
      permitsHeading: 'Exterior changes and permits',
      permitsText: 'Major exterior changes and additions — fences, sheds, pools, and similar work — follow <strong>City of Kettering</strong> permit rules. Start with the city: <a href="{cityConstructionUrl}" target="_blank" rel="noopener noreferrer">residential construction permits</a> and <a href="{cityGuidesUrl}" target="_blank" rel="noopener noreferrer">whether you need a permit</a>. City Planning &amp; Development: <span class="ltr-content">{cityPhone}</span> · <a href="mailto:{cityEmail}">{cityEmail}</a>. The HOA covenants still apply — see Community info.',
      stayHeading: 'Stay in touch',
      stayBullets: [
        'Email: <a href="mailto:{email}">{email}</a>',
        'Mail: {address}'
      ],
      basicsHeading: 'Everyday basics',
      basicsItems: [
        '<strong>Trash and recycling:</strong> Tuesday mornings, sometimes really early — put bins out the night before.',
        '<strong>Street parking:</strong> allowed under City of Kettering rules.',
        '<strong>Internet:</strong> Spectrum and Altafiber are available, and AT&T Fiber is finishing its buildout.'
      ],
      closing: 'Welcome to the neighborhood.',
      sincerely: 'Sincerely,',
      signoff: 'The Farrington Place HOA Board',
      topHeading: 'Top Things to Know',
      topItems: [
        '<strong>Dues are {amount} per house for {year}.</strong> They are due {dueMonthDay} each year.',
        '<strong>Pay on time.</strong> A {lateFee} late fee applies if dues are not paid by the end of {lateFeeMonth}.',
        '<strong>Our neighborhood has {parcels} houses.</strong>',
        '<strong>You care for your own home and yard.</strong> The HOA handles shared costs.',
        '<strong>Dues pay for the two common spaces.</strong> Costs include mowing, fertilization, insurance, and mail costs.',
        '<strong>Check with the City of Kettering before exterior work.</strong> This includes fences, sheds, and pools. Get any permit the city requires.',
        '<strong>The HOA is run by neighbors.</strong> The board is small and made up of homeowners here.',
        '<strong>The board is here to help.</strong> Email us with any question about dues or the neighborhood.',
        '<strong>Keep this Welcome Package.</strong> It has the contacts and payment steps you will need.'
      ],
      neighborhoodHeading: 'The Neighborhood',
      mapAlt: 'Map of Farrington Place showing {parcels} home lots on Farrington Drive, Glenn Abbey Drive, and Dunwoody Court, plus two common areas.',
      mapCaption: 'Neighborhood map of Farrington Place with {parcels} home lots and two common areas.',
      mapEnlarge: 'View larger map',
      neighborhoodParagraphs: [
        'Farrington Place has {parcels} homes on Farrington Drive, Glenn Abbey Drive, and Dunwoody Court, off Wilmington Pike in Kettering.',
        'The HOA owns and cares for two common areas. One is by Glenn Abbey Drive. The other is at the end of Dunwoody Court. The numbers on the map are the county lot numbers.'
      ],
      mapCredit: 'Lot lines from City of Kettering parcel data. Drawing is not a legal survey.',
      contactsHeading: 'Contacts and How to Pay',
      boardHeading: 'Board',
      boardName: 'Name',
      boardRole: 'Role',
      roles: {
        coPresident: 'Co-President'
      },
      addressHeading: 'HOA mailing address',
      emailHeading: 'Email',
      payHeading: 'Ways to pay dues',
      payMethods: {
        messenger: 'HOA Messenger. Pay through the app: <a href="{payUrl}">Pay dues online</a> or <a href="{signupUrl}">Sign up for HOA Messenger</a>.',
        check: 'Check. Mail it to the PO Box above.',
        bank: 'Bank bill pay or ACH. Send it from your bank.',
      }
    },
    notFound: {
      pageTitle: 'Page not found — Farrington Place HOA', eyebrow: 'Page not found', title: 'We could not find that page',
      text: 'The link may be old or mistyped. Head back home, or email the board and we will help you find what you need.',
      homeBtn: 'Back to home', contactBtn: 'Email the board'
    }
  };
  root.HOA_TRANSLATION_PARTS = root.HOA_TRANSLATION_PARTS || {};
  root.HOA_TRANSLATION_PARTS.en = part;
  if (typeof module !== 'undefined' && module.exports) module.exports = part;
})(typeof window !== 'undefined' ? window : globalThis);
