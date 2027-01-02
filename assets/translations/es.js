// Español catalog entry for the Farrington Place HOA site.
// Loaded before assets/translations.js.
(function (root) {
  const part = {
    label: 'Español', locale: 'es-US', direction: 'ltr',
    shared: {
      siteName: 'Farrington Place HOA',
      skipToContent: 'Saltar al contenido principal',
      navHome: 'Inicio', navWelcome: 'Bienvenida', navLetter: 'Carta de cuotas', navFinancials: 'Finanzas', navDocuments: 'Información comunitaria', navContact: 'Contacto',
      navPay: 'Pagar cuotas en línea',
      footerRights: 'Asociación de Propietarios de Farrington Place',
      langLabel: 'Idioma', primaryNav: 'Navegación principal', menuToggle: 'Mostrar u ocultar el menú',
      translationNotice: 'Parte del texto de este sitio se traduce por computadora. Avísenos si una traducción parece incorrecta.',
      translationFeedback: 'Informar un problema de traducción',
      paymentMethodNames: {
        messenger: 'HOA Messenger',
        check: 'Cheque',
        bank: 'Pago bancario o ACH'
      },
      paymentAddressNote: 'Incluya la dirección de su casa con el pago para que podamos acreditarlo a su hogar.',
      onlinePaymentFeeNote: 'HOA Messenger agrega un cargo a los pagos en línea: tarjeta de crédito o débito {cardPercent}\u00A0+\u00A0{cardFixedFee}; cheque electrónico (ACH)\u00A0{echeckPercent}\u00A0+\u00A0{echeckFixedFee}. El cargo se suma a su pago.',
      nextYearNote: 'El presupuesto y la carta de cuotas de {nextYear} están en camino. Esta página se actualizará cuando estén listos.'
    },
    home: {
      pageTitle: 'Farrington Place HOA',
      heroKicker: 'Kettering',
      heroTitle: 'Bienvenidos a Farrington Place',
      heroText: 'Somos un vecindario de {parcels} casas. Empiece por nuestro paquete de bienvenida, lea la carta de cuotas más reciente y consulte la junta y las finanzas en un solo lugar.',
      payBtn: 'Pagar cuotas en línea', welcomeBtn: 'Leer el paquete de bienvenida de la HOA', letterBtn: 'Ver la carta de cuotas anual más reciente',
      duesCardTitle: 'Cuotas para {year}', duesCardPerHome: 'por casa',
      duesCardDue: 'Vence el {dueDate}', duesCardLate: 'Recargo de {lateFee} si no se paga para el {lateFeeAfterDate}',
      duesCardPaid: '{paid} de {billed} casas pagaron la cuota completa',
      duesCardNote: 'Formas de pago: {methods}. {addressNote}',
      tileLetterTitle: 'Carta de cuotas', tileLetterText: 'Qué cubren las cuotas y cómo pagar',
      tileFinTitle: 'Finanzas', tileFinText: 'Ingresos y gastos de cada año',
      tileInfoTitle: 'Información comunitaria', tileInfoText: 'Avisos, datos de pago y registros',
      tileContactTitle: 'Contactar a la junta', tileContactText: 'Escríbanos por correo o carta',
      finPreviewKicker: 'Finanzas', finPreviewTitle: 'Adónde van las cuotas',
      finPreviewText: 'Ingresos y gastos de un vistazo.',
      finPreviewLink: 'Ver todos los años',
      finIncome: 'Ingresos', finExpenses: 'Gastos', finNet: 'Neto',
      finNetHint: 'Ingresos menos gastos',
      ctaTitle: '¿Preguntas? Hable con la junta.',
      ctaText: 'Envíenos su dirección y lo que necesita. Podemos ayudar con cuotas, espacios comunes y registros.',
      contactLink: 'Escribir a la junta',
      boardLabel: 'Junta', boardValue: '{boardNames} son copresidentes.',
      meetingLabel: 'Reunión anual', meetingValue: 'Se programará en {nextYear}. La fecha, la hora y el lugar se publicarán aquí cuando se fijen.',
      spacesLabel: 'Espacios comunes', spacesValue: 'La parcela de la torre de agua en Farrington Drive y el retorno al final de Dunwoody Court.'
    },
    financials: {
      pageTitle: 'Finanzas — Farrington Place HOA',
      eyebrow: 'Resumen anual', title: 'Adónde van las cuotas',
      intro: 'Un resumen sencillo de los ingresos y gastos de cada año. Todos los montos están en dólares estadounidenses.',
      sourceNote: 'Las cifras provienen de los registros anuales de la junta. ¿Preguntas? Escriba a <a href="mailto:{email}">{email}</a>.',
      fallback: 'Los datos financieros no se pueden cargar ahora. Vuelva más tarde o escriba a <a href="mailto:{email}">{email}</a>.',
      paidInFull: '{paid} de {billed} casas pagaron la cuota completa',
      income: 'Ingresos', totalExpenses: 'Gastos totales', expensesHeading: 'Gastos por categoría',
      net: 'Neto', netHint: 'Ingresos menos gastos',
      yearJumpLabel: 'Ir a un año',
      categories: {
        commonArea: 'Gastos de áreas comunes', misc: 'Otros'
      },
      roundingNote: 'Los importes por categoría se redondean a dólares enteros, por lo que pueden diferir del total en un dólar.'
    },
    annual: {
      eyebrow: 'Carta de cuotas',
      pageTitle: 'Carta de cuotas — Farrington Place HOA',
      backHome: 'Volver al inicio', printBtn: 'Imprimir esta carta', requestCopy: 'Solicitar una copia',
      parcelTag: '{parcels} casas · {location}', title: 'Carta anual de cuotas',
      kpiDuesLabel: 'Cuota anual', kpiDueLabel: 'Fecha de vencimiento', kpiLateLabel: 'Recargo por mora', kpiParcelsLabel: 'Casas',
      greeting: 'Estimados vecinos:',
      paragraphs: [
        'La cuota de {year} es de {amount} por casa y vence el {dueDate}. Se aplica un recargo de {lateFee} si no se paga para el {lateFeeAfterDate}.',
        'Las cuotas de nuestras {parcels} casas pagan el cuidado del césped, el mantenimiento general y el seguro de responsabilidad civil de nuestros dos espacios comunes.',
        'La asociación no puede disolverse ni entregarse a la ciudad. Si la junta tiene que iniciar un cobro legal, el propietario paga esos costos.'
      ],
      finLinkHeading: 'Finanzas anuales',
      finLinkText: 'Vea los ingresos y gastos de cada año y cuántas casas pagaron la cuota completa.',
      finLinkCta: 'Ver finanzas',
      payHeading: 'Cómo pagar',
      payMethods: {
        messenger: 'HOA Messenger: pague desde la aplicación. Regístrese o pague en línea con los botones de abajo.',
        check: 'Cheque: envíelo por correo a {address}.',
        bank: 'Pago bancario o ACH: envíelo desde su banco.',
      },
      govHeading: 'Espacios comunes y junta',
      govAreas: 'Espacios comunes: la parcela de la torre de agua en Farrington Drive y el retorno al final de Dunwoody Court.',
      govBoard: '{boardNames} son copresidentes.',
      signoff: 'Gracias por ayudar a que Farrington Place sea un buen lugar para vivir,',
      signature: 'Junta de Farrington Place HOA',
      payCta: 'Pagar cuotas en línea', signupCta: 'Registrarse en HOA Messenger'
    },
    documents: {
      pageTitle: 'Información comunitaria — Farrington Place HOA',
      eyebrow: 'Avisos y registros', title: 'Información comunitaria',
      pageSub: 'Avisos, datos de pago y registros en un solo lugar. Si necesita algo que no está aquí, escriba a la junta y pídalo.',
      readOnline: 'Leer la carta de cuotas', contactBoard: 'Contactar a la junta', openMessenger: 'Pagar cuotas en línea',
      contactPrompt: '¿Necesita algo más? Escriba a la junta.', contactBtn: 'Escribir a la junta',
      openPdf: 'Abrir PDF',
      cityLink: 'Visitar el sitio de la Ciudad de Kettering',
      docs: [
        { title: 'Carta anual de cuotas {year}', meta: '{letterMonthYear}', category: 'Carta de cuotas', description: 'El monto de las cuotas, la fecha de vencimiento, formas de pago y un enlace a las finanzas anuales.', href: 'annualletter.html', ctaType: 'read' },
        { title: 'Convenios de la HOA', meta: 'PDF', category: 'Documentos rectores', description: 'Los convenios registrados para las casas de Farrington Place.', href: 'assets/documents/Farrington%20Place%20HOA%20covenants.pdf', ctaType: 'pdf' },
        { title: 'Plano del vecindario', meta: 'PDF', category: 'Documentos rectores', description: 'El plano registrado de los lotes y áreas comunes de Farrington Place.', href: 'assets/documents/Farrington%20Place%20Plat.pdf', ctaType: 'pdf' },
        { title: 'La ciudad rechaza asumir las responsabilidades de la HOA', meta: 'PDF', category: 'Documentos rectores', description: 'Carta de la ciudad de Kettering en la que rechaza asumir las responsabilidades de la asociación relativas a la detención de aguas pluviales y el mantenimiento de las áreas comunes.', href: 'assets/documents/City%E2%80%99s%20Assumption%20of%20Farrington%20HOA%20Responsibilities.pdf', ctaType: 'pdf' },
        { title: 'Pagar cuotas con HOA Messenger', meta: 'Disponible ahora', category: 'Cuotas', description: 'Pague en línea o cree su cuenta de HOA Messenger. {feeNote} Incluya su dirección con el pago.', href: '{payUrl}', ctaType: 'external', method: 'messenger' },
        { title: 'Pagar con cheque', meta: 'Disponible ahora', category: 'Cuotas', description: 'Envíe su cheque a {address}.', href: 'contact.html', ctaType: 'contact', method: 'check' },
        { title: 'Venta de una casa o solicitud de una compañía de títulos', meta: 'Por correo', category: 'Venta', description: 'Escriba a la junta con la dirección de la propiedad para obtener el estado de cuotas de una parcela. Incluir la fecha de cierre es útil.', href: 'contact.html', ctaType: 'contact' },
        { title: 'Cercas, cobertizos, piscinas y ampliaciones', meta: 'Ciudad de Kettering', category: 'Permisos y reglas', description: 'Los cambios exteriores importantes siguen las reglas de permisos de la Ciudad de Kettering. Los convenios de la HOA anteriores siguen aplicando. Consulte con la ciudad antes de empezar.', href: '{cityConstructionUrl}', ctaType: 'city' },
        { title: 'Actas de reuniones y otros registros', meta: 'A solicitud', category: 'Registros', description: 'Las actas y otros registros de la junta no se publican en línea. Escriba a la junta para pedir una copia.', href: 'contact.html', ctaType: 'contact' }
      ]
    },
    contact: {
      pageTitle: 'Contacto — Farrington Place HOA',
      eyebrow: 'Contacto', title: 'Hable con la junta',
      sub: '¿Preguntas sobre cuotas, espacios comunes o registros? Envíe un correo a la junta. Incluya su dirección para que podamos encontrar su casa.',
      emailLabel: 'Correo electrónico', emailBtn: 'Escribir a la junta',
      tipTitle: 'Datos útiles', tipText: 'Díganos su dirección y qué necesita. Si pide un registro, indique el documento o el año si lo sabe.',
      responseNote: 'Este buzón lo revisa un vecino voluntario de la HOA. Los tiempos de respuesta pueden variar, pero tratamos de responder en un plazo de 24 horas.',
      duesLabel: 'Pagar cuotas', duesText: 'Formas de pago: {methods}. {addressNote}', duesBtn: 'Pagar cuotas en línea',
      mailLabel: 'Dirección postal', mailNote: 'Envíe cheques y cartas aquí.',
      titleLabel: 'Venta o compañía de títulos', titleText: 'Escriba a la junta con la dirección de la propiedad para obtener el estado de cuotas de una parcela. Incluir la fecha de cierre es útil.'
    },
    welcome: {
      eyebrow: 'Paquete de bienvenida',
      pageTitle: 'Paquete de bienvenida — Farrington Place HOA',
      title: 'Paquete de bienvenida de Farrington Place HOA',
      downloadHeading: 'Descargar este paquete',
      letterHeading: 'Carta de bienvenida',
      greeting: 'Estimado propietario:',
      letterParagraphs: [
        'Bienvenido a Farrington Place. Nos alegra tenerlo en el vecindario.',
        'La Asociación de Propietarios de Farrington Place (HOA) está dirigida por una pequeña junta de vecinos. Se encarga de los gastos compartidos que mantienen nuestro vecindario en buen estado. Cada propietario cuida su propia casa y jardín.',
        'Este paquete es una guía breve. Le da los datos que necesita primero.'
      ],
      duesHeading: 'Cuotas',
      duesBullets: [
        'Las cuotas son de <strong>{amount} por casa para {year}</strong>.',
        'Las cuotas vencen el <strong>{dueMonthDay}</strong> de cada año.',
        'Se aplica un <strong>recargo de {lateFee}</strong> si las cuotas no se pagan para el final de {lateFeeMonth}.',
        'Las cuotas pagan los dos espacios comunes de los que se encarga la comunidad. Los gastos incluyen corte de césped, fertilización, seguro y costos de correo.'
      ],
      permitsHeading: 'Cambios exteriores y permisos',
      permitsText: 'Los cambios exteriores importantes y las ampliaciones — cercas, cobertizos, piscinas y trabajos similares — siguen las reglas de permisos de la <strong>Ciudad de Kettering</strong>. Empiece con la ciudad: <a href="{cityConstructionUrl}" target="_blank" rel="noopener noreferrer">permisos de construcción residencial</a> y <a href="{cityGuidesUrl}" target="_blank" rel="noopener noreferrer">si necesita un permiso</a>. Planificación y Desarrollo de la ciudad: <span class="ltr-content">{cityPhone}</span> · <a href="mailto:{cityEmail}">{cityEmail}</a>. Los convenios de la HOA siguen aplicando — vea Información comunitaria.',
      stayHeading: 'Manténgase en contacto',
      stayBullets: [
        'Correo electrónico: <a href="mailto:{email}">{email}</a>',
        'Correo postal: {address}'
      ],
      basicsHeading: 'Lo básico de cada día',
      basicsItems: [
        '<strong>Basura y reciclaje:</strong> los martes por la mañana, a veces muy temprano — saque los contenedores la noche anterior.',
        '<strong>Estacionamiento en la calle:</strong> permitido según las reglas de la Ciudad de Kettering.',
        '<strong>Internet:</strong> Spectrum y Altafiber están disponibles, y AT&T Fiber está terminando su instalación.'
      ],
      closing: 'Bienvenido al vecindario.',
      sincerely: 'Atentamente,',
      signoff: 'La junta de Farrington Place HOA',
      topHeading: 'Cosas principales que debe saber',
      topItems: [
        '<strong>Las cuotas son de {amount} por casa para {year}.</strong> Vencen el {dueMonthDay} de cada año.',
        '<strong>Pague a tiempo.</strong> Se aplica un recargo de {lateFee} si las cuotas no se pagan para el final de {lateFeeMonth}.',
        '<strong>Nuestro vecindario tiene {parcels} casas.</strong>',
        '<strong>Usted cuida su propia casa y jardín.</strong> La HOA se encarga de los gastos compartidos.',
        '<strong>Las cuotas pagan los dos espacios comunes.</strong> Los gastos incluyen corte de césped, fertilización, seguro y costos de correo.',
        '<strong>Consulte con la Ciudad de Kettering antes de trabajar en el exterior.</strong> Esto incluye cercas, cobertizos y piscinas. Obtenga cualquier permiso que la ciudad requiera.',
        '<strong>La HOA está dirigida por vecinos.</strong> La junta es pequeña y está formada por propietarios de aquí.',
        '<strong>La junta está para ayudar.</strong> Escríbanos con cualquier pregunta sobre las cuotas o el vecindario.',
        '<strong>Guarde este paquete.</strong> Tiene los contactos y los pasos de pago que necesitará.'
      ],
      neighborhoodHeading: 'El vecindario',
      mapAlt: 'Mapa de Farrington Place que muestra {parcels} lotes de casas en Farrington Drive, Glenn Abbey Drive y Dunwoody Court, además de dos áreas comunes.',
      mapCaption: 'Mapa del vecindario de Farrington Place con {parcels} lotes de casas y dos áreas comunes.',
      mapEnlarge: 'Ver mapa más grande',
      neighborhoodParagraphs: [
        'Farrington Place tiene {parcels} casas en Farrington Drive, Glenn Abbey Drive y Dunwoody Court, cerca de Wilmington Pike en Kettering.',
        'La HOA es dueña y cuida dos áreas comunes. Una está junto a Glenn Abbey Drive. La otra está al final de Dunwoody Court. Los números del mapa son los números de lote del condado.'
      ],
      mapCredit: 'Líneas de lotes tomadas de datos de parcelas de la Ciudad de Kettering. El dibujo no es un levantamiento legal.',
      contactsHeading: 'Contactos y cómo pagar',
      boardHeading: 'Junta',
      boardName: 'Nombre',
      boardRole: 'Cargo',
      roles: {
        coPresident: 'Copresidente'
      },
      addressHeading: 'Dirección postal de la HOA',
      emailHeading: 'Correo electrónico',
      payHeading: 'Formas de pagar las cuotas',
      payMethods: {
        messenger: 'HOA Messenger. Pague desde la aplicación: <a href="{payUrl}">Pagar cuotas en línea</a> o <a href="{signupUrl}">Registrarse en HOA Messenger</a>.',
        check: 'Cheque. Envíelo por correo al apartado postal indicado arriba.',
        bank: 'Pago bancario o ACH. Envíelo desde su banco.',
      }
    },
    notFound: {
      pageTitle: 'Página no encontrada — Farrington Place HOA', eyebrow: 'Página no encontrada', title: 'No pudimos encontrar esa página',
      text: 'El enlace puede ser antiguo o estar mal escrito. Vuelva al inicio o escriba a la junta y le ayudaremos a encontrar lo que necesita.',
      homeBtn: 'Volver al inicio', contactBtn: 'Escribir a la junta'
    }
  };
  root.HOA_TRANSLATION_PARTS = root.HOA_TRANSLATION_PARTS || {};
  root.HOA_TRANSLATION_PARTS.es = part;
  if (typeof module !== 'undefined' && module.exports) module.exports = part;
})(typeof window !== 'undefined' ? window : globalThis);
