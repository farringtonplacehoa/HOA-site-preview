// Français catalog entry for the Farrington Place HOA site.
// Loaded before assets/translations.js.
(function (root) {
  const part = {
    label: 'Français', locale: 'fr-CA', direction: 'ltr',
    shared: {
      siteName: 'Farrington Place HOA',
      skipToContent: 'Aller au contenu principal',
      navHome: 'Accueil', navWelcome: 'Bienvenue', navLetter: 'Lettre de cotisation', navFinancials: 'Finances', navDocuments: 'Vie communautaire', navContact: 'Contact',
      navPay: 'Payer les cotisations en ligne',
      footerRights: 'Association des propriétaires de Farrington Place',
      langLabel: 'Langue', primaryNav: 'Navigation principale', menuToggle: 'Afficher ou masquer le menu',
      translationNotice: 'Certains textes de ce site sont traduits par ordinateur. Dites-nous si une traduction semble incorrecte.',
      translationFeedback: 'Signaler un problème de traduction',
      paymentMethodNames: {
        messenger: 'HOA Messenger',
        check: 'Chèque',
        bank: 'Paiement bancaire ou ACH'
      },
      paymentAddressNote: 'Indiquez l’adresse de votre maison avec le paiement pour que nous puissions le créditer à votre domicile.',
      onlinePaymentFeeNote: 'HOA Messenger ajoute des frais aux paiements en ligne : carte de crédit ou de débit {cardPercent}\u00A0+\u00A0{cardFixedFee} ; chèque électronique (ACH)\u00A0{echeckPercent}\u00A0+\u00A0{echeckFixedFee}. Ces frais s’ajoutent à votre paiement.',
      nextYearNote: 'Le budget et la lettre de cotisation de {nextYear} arrivent bientôt. Cette page sera mise à jour quand ils seront prêts.'
    },
    home: {
      pageTitle: 'Farrington Place HOA',
      heroKicker: 'Kettering',
      heroTitle: 'Bienvenue à Farrington Place',
      heroText: 'Nous sommes un quartier de {parcels} maisons. Commencez par notre dossier de bienvenue, lisez la dernière lettre de cotisation et retrouvez le conseil et les finances au même endroit.',
      payBtn: 'Payer les cotisations en ligne', welcomeBtn: 'Lire le dossier de bienvenue de l’HOA', letterBtn: 'Voir la dernière lettre de cotisation annuelle',
      duesCardTitle: 'Cotisation {year}', duesCardPerHome: 'par maison',
      duesCardDue: 'À payer le {dueDate}', duesCardLate: 'Pénalité de {lateFee} si la cotisation n’est pas payée d’ici le {lateFeeAfterDate}',
      duesCardPaid: '{paid} maisons sur {billed} ont payé la cotisation complète',
      duesCardNote: 'Modes de paiement : {methods}. {addressNote}',
      tileLetterTitle: 'Lettre de cotisation', tileLetterText: 'Ce que couvre la cotisation et comment payer',
      tileFinTitle: 'Finances', tileFinText: 'Recettes et dépenses pour chaque année',
      tileInfoTitle: 'Vie communautaire', tileInfoText: 'Avis, modes de paiement et archives',
      tileContactTitle: 'Contacter le conseil', tileContactText: 'Écrivez-nous par e-mail ou par courrier',
      finPreviewKicker: 'Finances', finPreviewTitle: 'Où vont les cotisations',
      finPreviewText: 'Les recettes et les dépenses en un coup d’œil.',
      finPreviewLink: 'Voir toutes les années',
      finIncome: 'Recettes', finExpenses: 'Dépenses', finNet: 'Net',
      finNetHint: 'Recettes moins dépenses',
      ctaTitle: 'Des questions ? Parlez au conseil.',
      ctaText: 'Envoyez-nous votre adresse et votre demande. Nous pouvons aider pour les cotisations, les espaces communs et les archives.',
      contactLink: 'Écrire au conseil',
      boardLabel: 'Conseil', boardValue: '{boardNames} sont coprésidents.',
      meetingLabel: 'Réunion annuelle', meetingValue: 'À programmer en {nextYear}. La date, l’heure et le lieu seront publiés ici dès qu’ils seront fixés.',
      spacesLabel: 'Espaces communs', spacesValue: 'La parcelle du château d’eau sur Farrington Drive et l’aire de retournement au bout de Dunwoody Court.'
    },
    financials: {
      pageTitle: 'Finances — Farrington Place HOA',
      eyebrow: 'Résumé annuel', title: 'Où vont les cotisations',
      intro: 'Un résumé simple des recettes et des dépenses pour chaque année. Tous les montants sont en dollars américains.',
      sourceNote: 'Les chiffres proviennent des registres annuels du conseil. Des questions ? Écrivez à <a href="mailto:{email}">{email}</a>.',
      fallback: 'Les données financières ne peuvent pas se charger pour le moment. Revenez plus tard ou écrivez à <a href="mailto:{email}">{email}</a>.',
      paidInFull: '{paid} maisons sur {billed} ont payé la cotisation complète',
      income: 'Recettes', totalExpenses: 'Dépenses totales', expensesHeading: 'Dépenses par catégorie',
      net: 'Net', netHint: 'Recettes moins dépenses',
      yearJumpLabel: 'Aller à une année',
      categories: {
        commonArea: 'Dépenses des espaces communs', misc: 'Autres'
      },
      roundingNote: 'Les montants par catégorie sont arrondis au dollar près et peuvent donc différer du total d’un dollar.'
    },
    annual: {
      eyebrow: 'Lettre de cotisation',
      pageTitle: 'Lettre de cotisation — Farrington Place HOA',
      backHome: 'Retour à l’accueil', printBtn: 'Imprimer cette lettre', requestCopy: 'Demander une copie',
      parcelTag: '{parcels} maisons · {location}', title: 'Lettre annuelle de cotisation',
      kpiDuesLabel: 'Cotisation annuelle', kpiDueLabel: 'Échéance', kpiLateLabel: 'Pénalité de retard', kpiParcelsLabel: 'Maisons',
      greeting: 'Chers voisins,',
      paragraphs: [
        'La cotisation {year} est de {amount} par maison, à payer le {dueDate}. Une pénalité de {lateFee} s’applique si la cotisation n’est pas payée d’ici le {lateFeeAfterDate}.',
        'Les cotisations de nos {parcels} maisons financent l’entretien des pelouses, l’entretien général et l’assurance responsabilité civile de nos deux espaces communs.',
        'L’association ne peut pas être dissoute ni remise à la ville. Si le conseil doit engager un recouvrement juridique, le propriétaire paie ces frais.'
      ],
      finLinkHeading: 'Finances annuelles',
      finLinkText: 'Consultez les recettes et dépenses de chaque année, et le nombre de maisons ayant payé la cotisation complète.',
      finLinkCta: 'Voir les finances',
      payHeading: 'Comment payer',
      payMethods: {
        messenger: 'HOA Messenger : payez via l’application. Inscrivez-vous ou payez en ligne avec les boutons ci-dessous.',
        check: 'Chèque : envoyez-le par courrier à {address}.',
        bank: 'Paiement bancaire ou ACH : envoyez-le depuis votre banque.',
      },
      govHeading: 'Espaces communs et conseil',
      govAreas: 'Espaces communs : la parcelle du château d’eau sur Farrington Drive et l’aire de retournement au bout de Dunwoody Court.',
      govBoard: '{boardNames} sont coprésidents.',
      signoff: 'Merci d’aider à faire de Farrington Place un bon endroit où vivre,',
      signature: 'Conseil de Farrington Place HOA',
      payCta: 'Payer les cotisations en ligne', signupCta: 'S’inscrire à HOA Messenger'
    },
    documents: {
      pageTitle: 'Vie communautaire — Farrington Place HOA',
      eyebrow: 'Avis et archives', title: 'Infos communautaires',
      pageSub: 'Avis, modes de paiement et archives au même endroit. Si vous avez besoin d’un document absent de cette page, écrivez au conseil pour le demander.',
      readOnline: 'Lire la lettre de cotisation', contactBoard: 'Contacter le conseil', openMessenger: 'Payer les cotisations en ligne',
      contactPrompt: 'Besoin d’autre chose ? Écrivez au conseil.', contactBtn: 'Écrire au conseil',
      openPdf: 'Ouvrir le PDF',
      cityLink: 'Visiter le site de la Ville de Kettering',
      docs: [
        { title: 'Lettre annuelle de cotisation {year}', meta: '{letterMonthYear}', category: 'Lettre de cotisation', description: 'Le montant de la cotisation, l’échéance, les modes de paiement et un lien vers les finances annuelles.', href: 'annualletter.html', ctaType: 'read' },
        { title: 'Règlements de l’association', meta: 'PDF', category: 'Documents directeurs', description: 'Les règlements enregistrés pour les maisons de Farrington Place.', href: 'assets/documents/Farrington%20Place%20HOA%20covenants.pdf', ctaType: 'pdf' },
        { title: 'Plan du quartier', meta: 'PDF', category: 'Documents directeurs', description: 'Le plan enregistré des lots et des espaces communs de Farrington Place.', href: 'assets/documents/Farrington%20Place%20Plat.pdf', ctaType: 'pdf' },
        { title: 'La ville refuse de prendre en charge les responsabilités de l’association', meta: 'PDF', category: 'Documents directeurs', description: 'Lettre de la ville de Kettering refusant de prendre en charge les responsabilités de l’association concernant la rétention des eaux pluviales et l’entretien des espaces communs.', href: 'assets/documents/City%E2%80%99s%20Assumption%20of%20Farrington%20HOA%20Responsibilities.pdf', ctaType: 'pdf' },
        { title: 'Payer la cotisation avec HOA Messenger', meta: 'Disponible', category: 'Cotisations', description: 'Payez en ligne ou créez votre compte HOA Messenger. {feeNote} Indiquez votre adresse avec le paiement.', href: '{payUrl}', ctaType: 'external', method: 'messenger' },
        { title: 'Payer par chèque', meta: 'Disponible', category: 'Cotisations', description: 'Envoyez votre chèque à {address}.', href: 'contact.html', ctaType: 'contact', method: 'check' },
        { title: 'Vente d’une maison ou demande d’une compagnie de titres', meta: 'Par e-mail', category: 'Vente', description: 'Écrivez au conseil avec l’adresse du bien pour obtenir l’état des cotisations d’une parcelle. Indiquer la date de clôture est utile.', href: 'contact.html', ctaType: 'contact' },
        { title: 'Clôtures, cabanons, piscines et agrandissements', meta: 'Ville de Kettering', category: 'Permis et règles', description: 'Les travaux extérieurs importants suivent les règles de permis de la Ville de Kettering. Les règlements de l’association ci-dessus s’appliquent toujours. Renseignez-vous auprès de la ville avant de commencer.', href: '{cityConstructionUrl}', ctaType: 'city' },
        { title: 'Procès-verbaux et autres archives', meta: 'Sur demande', category: 'Archives', description: 'Les procès-verbaux et autres archives du conseil ne sont pas publiés en ligne. Écrivez au conseil pour en demander une copie.', href: 'contact.html', ctaType: 'contact' }
      ]
    },
    contact: {
      pageTitle: 'Contact — Farrington Place HOA',
      eyebrow: 'Contact', title: 'Parler au conseil',
      sub: 'Des questions sur les cotisations, les espaces communs ou les archives ? Envoyez un e-mail au conseil. Indiquez votre adresse pour que nous puissions trouver votre maison.',
      emailLabel: 'E-mail', emailBtn: 'Écrire au conseil',
      tipTitle: 'Détails utiles', tipText: 'Dites-nous votre adresse et ce dont vous avez besoin. Pour une demande d’archive, nommez le document ou l’année si vous la connaissez.',
      responseNote: 'Cette boîte e-mail est consultée par un voisin bénévole de l’association. Les délais de réponse peuvent varier, mais nous essayons de répondre sous 24 heures.',
      duesLabel: 'Payer les cotisations', duesText: 'Modes de paiement : {methods}. {addressNote}', duesBtn: 'Payer les cotisations en ligne',
      mailLabel: 'Adresse postale', mailNote: 'Envoyez chèques et courrier ici.',
      titleLabel: 'Vente ou compagnie de titres', titleText: 'Écrivez au conseil avec l’adresse du bien pour obtenir l’état des cotisations d’une parcelle. Indiquer la date de clôture est utile.'
    },
    welcome: {
      eyebrow: 'Dossier de bienvenue',
      pageTitle: 'Dossier de bienvenue — Farrington Place HOA',
      title: 'Dossier de bienvenue de Farrington Place HOA',
      downloadHeading: 'Télécharger ce dossier',
      letterHeading: 'Lettre de bienvenue',
      greeting: 'Cher propriétaire,',
      letterParagraphs: [
        'Bienvenue à Farrington Place. Nous sommes heureux de vous accueillir dans le quartier.',
        'L’Association des propriétaires de Farrington Place (HOA) est dirigée par un petit conseil de voisins. Elle s’occupe des frais partagés qui gardent notre quartier en bon état. Chaque propriétaire entretient sa propre maison et son jardin.',
        'Ce dossier est un guide court. Il vous donne d’abord les faits essentiels.'
      ],
      duesHeading: 'Cotisation',
      duesBullets: [
        'La cotisation est de <strong>{amount} par maison pour {year}</strong>.',
        'La cotisation est à payer le <strong>{dueMonthDay}</strong> chaque année.',
        'Une <strong>pénalité de {lateFee}</strong> s’applique si la cotisation n’est pas payée avant la fin du mois d’{lateFeeMonth}.',
        'La cotisation paie les deux espaces communs dont la communauté est responsable. Les frais comprennent la tonte, la fertilisation, l’assurance et les frais postaux.'
      ],
      permitsHeading: 'Travaux extérieurs et permis',
      permitsText: 'Les travaux extérieurs importants et les agrandissements — clôtures, cabanons, piscines et travaux similaires — suivent les règles de permis de la <strong>Ville de Kettering</strong>. Commencez par la ville : <a href="{cityConstructionUrl}" target="_blank" rel="noopener noreferrer">permis de construction résidentielle</a> et <a href="{cityGuidesUrl}" target="_blank" rel="noopener noreferrer">si un permis est nécessaire</a>. Planification et développement de la ville : <span class="ltr-content">{cityPhone}</span> · <a href="mailto:{cityEmail}">{cityEmail}</a>. Les règlements de l’association s’appliquent toujours — voir Informations communautaires.',
      stayHeading: 'Garder le contact',
      stayBullets: [
        'Courriel : <a href="mailto:{email}">{email}</a>',
        'Courrier : {address}'
      ],
      basicsHeading: 'L’essentiel au quotidien',
      basicsItems: [
        '<strong>Ordures et recyclage :</strong> le mardi matin, parfois très tôt — sortez les bacs la veille au soir.',
        '<strong>Stationnement dans la rue :</strong> autorisé selon les règles de la Ville de Kettering.',
        '<strong>Internet :</strong> Spectrum et Altafiber sont disponibles, et AT&T Fiber termine son déploiement.'
      ],
      closing: 'Bienvenue dans le quartier.',
      sincerely: 'Cordialement,',
      signoff: 'Le conseil de Farrington Place HOA',
      topHeading: 'Les points essentiels à connaître',
      topItems: [
        '<strong>La cotisation est de {amount} par maison pour {year}.</strong> Elle est à payer le {dueMonthDay} chaque année.',
        '<strong>Payez à temps.</strong> Une pénalité de {lateFee} s’applique si la cotisation n’est pas payée avant la fin du mois d’{lateFeeMonth}.',
        '<strong>Notre quartier compte {parcels} maisons.</strong>',
        '<strong>Vous entretenez votre propre maison et votre jardin.</strong> La HOA s’occupe des frais partagés.',
        '<strong>La cotisation paie les deux espaces communs.</strong> Les frais comprennent la tonte, la fertilisation, l’assurance et les frais postaux.',
        '<strong>Renseignez-vous auprès de la Ville de Kettering avant des travaux extérieurs.</strong> Cela comprend les clôtures, les cabanons et les piscines. Obtenez tout permis exigé par la ville.',
        '<strong>La HOA est dirigée par des voisins.</strong> Le conseil est petit et composé de propriétaires du quartier.',
        '<strong>Le conseil est là pour aider.</strong> Écrivez-nous pour toute question sur la cotisation ou le quartier.',
        '<strong>Conservez ce dossier.</strong> Il contient les contacts et les étapes de paiement dont vous aurez besoin.'
      ],
      neighborhoodHeading: 'Le quartier',
      mapAlt: 'Carte de Farrington Place montrant {parcels} lots de maisons sur Farrington Drive, Glenn Abbey Drive et Dunwoody Court, ainsi que deux espaces communs.',
      mapCaption: 'Carte du quartier de Farrington Place avec {parcels} lots de maisons et deux espaces communs.',
      mapEnlarge: 'Voir la carte en plus grand',
      neighborhoodParagraphs: [
        'Farrington Place compte {parcels} maisons sur Farrington Drive, Glenn Abbey Drive et Dunwoody Court, près de Wilmington Pike à Kettering.',
        'La HOA possède et entretient deux espaces communs. L’un se trouve près de Glenn Abbey Drive. L’autre est au bout de Dunwoody Court. Les numéros sur la carte sont les numéros de lot du comté.'
      ],
      mapCredit: 'Lignes de lots tirées des données de parcelles de la Ville de Kettering. Le dessin n’est pas un levé légal.',
      contactsHeading: 'Contacts et paiement',
      boardHeading: 'Conseil',
      boardName: 'Nom',
      boardRole: 'Rôle',
      roles: {
        coPresident: 'Coprésident'
      },
      addressHeading: 'Adresse postale de la HOA',
      emailHeading: 'Courriel',
      payHeading: 'Modes de paiement de la cotisation',
      payMethods: {
        messenger: 'HOA Messenger. Payez via l’application : <a href="{payUrl}">Payer les cotisations en ligne</a> ou <a href="{signupUrl}">S’inscrire à HOA Messenger</a>.',
        check: 'Chèque. Envoyez-le par courrier à la boîte postale ci-dessus.',
        bank: 'Paiement bancaire ou ACH. Envoyez-le depuis votre banque.',
      }
    },
    notFound: {
      pageTitle: 'Page introuvable — Farrington Place HOA', eyebrow: 'Page introuvable', title: 'Nous n’avons pas trouvé cette page',
      text: 'Le lien est peut-être ancien ou mal saisi. Retournez à l’accueil, ou écrivez au conseil et nous vous aiderons à trouver ce qu’il vous faut.',
      homeBtn: 'Retour à l’accueil', contactBtn: 'Écrire au conseil'
    }
  };
  root.HOA_TRANSLATION_PARTS = root.HOA_TRANSLATION_PARTS || {};
  root.HOA_TRANSLATION_PARTS.fr = part;
  if (typeof module !== 'undefined' && module.exports) module.exports = part;
})(typeof window !== 'undefined' ? window : globalThis);
