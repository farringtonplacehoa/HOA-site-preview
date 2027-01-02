// 中文（普通话） catalog entry for the Farrington Place HOA site.
// Loaded before assets/translations.js.
(function (root) {
  const part = {
    label: '中文（普通话）', locale: 'zh-CN', direction: 'ltr',
    shared: {
      siteName: 'Farrington Place HOA',
      skipToContent: '跳转到主要内容',
      navHome: '首页', navWelcome: '欢迎', navLetter: '会费信函', navFinancials: '财务', navDocuments: '社区信息', navContact: '联系',
      navPay: '在线缴纳会费',
      footerRights: 'Farrington Place 业主协会',
      langLabel: '语言', primaryNav: '主导航', menuToggle: '打开或关闭导航菜单',
      translationNotice: '本网站部分内容由电脑翻译。如发现翻译问题，请告诉我们。',
      translationFeedback: '报告翻译问题',
      paymentMethodNames: {
        messenger: 'HOA Messenger',
        check: '支票',
        bank: '银行网银或 ACH'
      },
      paymentAddressNote: '付款时请附上您的住户地址，以便我们记入您的账户。',
      onlinePaymentFeeNote: 'HOA Messenger 会向在线付款收取手续费：信用卡或借记卡 {cardPercent}\u00A0+\u00A0{cardFixedFee}；电子支票（ACH）\u00A0{echeckPercent}\u00A0+\u00A0{echeckFixedFee}。手续费将加到您的付款中。',
      nextYearNote: '{nextYear} 年的预算和会费通知正在准备中。准备好后，本页将更新。'
    },
    home: {
      pageTitle: 'Farrington Place HOA',
      heroKicker: '凯特灵',
      heroTitle: '欢迎来到 Farrington Place',
      heroText: '我们是一个有 {parcels} 户居民的社区。请先阅读欢迎资料包和最新的会费信函，并在这里查看管理委员会和财务信息。',
      payBtn: '在线缴纳会费', welcomeBtn: '阅读 HOA 欢迎资料包', letterBtn: '查看最新的年度会费信函',
      duesCardTitle: '{year} 年会费', duesCardPerHome: '每户',
      duesCardDue: '截止日期：{dueDate}', duesCardLate: '到 {lateFeeAfterDate} 仍未缴纳，将收取 {lateFee} 滞纳金',
      duesCardPaid: '{billed} 户中有 {paid} 户已全额缴纳',
      duesCardNote: '缴费方式：{methods}。{addressNote}',
      tileLetterTitle: '会费信函', tileLetterText: '会费用途与缴费方式',
      tileFinTitle: '财务', tileFinText: '每年的收入和支出',
      tileInfoTitle: '社区信息', tileInfoText: '通知、缴费说明与记录',
      tileContactTitle: '联系管理委员会', tileContactText: '通过电子邮件或信件联系我们',
      finPreviewKicker: '财务', finPreviewTitle: '会费花在哪里',
      finPreviewText: '收支概况一目了然。',
      finPreviewLink: '查看所有年份',
      finIncome: '收入', finExpenses: '支出', finNet: '净额',
      finNetHint: '收入减支出',
      ctaTitle: '有问题？请联系管理委员会。',
      ctaText: '请发送电子邮件并写明您的街道地址和需求。我们可以协助处理会费、公共区域和记录查询。',
      contactLink: '给管理委员会发邮件',
      boardLabel: '管理委员会', boardValue: '{boardNames} 担任共同主席。',
      meetingLabel: '年度会议', meetingValue: '将于 {nextYear} 年安排。日期、时间和地点确定后将在此公布。',
      spacesLabel: '公共区域', spacesValue: 'Farrington Drive 的水塔地块，以及 Dunwoody Court 尽头的车辆回转处。'
    },
    financials: {
      pageTitle: '财务 — Farrington Place HOA',
      eyebrow: '年度摘要', title: '会费花在哪里',
      intro: '每年的收入和支出简明摘要。所有金额均以美元计。',
      sourceNote: '数据来自管理委员会的年度记录。有疑问？请发邮件至 <a href="mailto:{email}">{email}</a>。',
      fallback: '财务数据暂时无法加载。请稍后再试，或发邮件至 <a href="mailto:{email}">{email}</a>。',
      paidInFull: '{billed} 户中有 {paid} 户已全额缴纳会费',
      income: '收入', totalExpenses: '总支出', expensesHeading: '按类别划分的支出',
      net: '净额', netHint: '收入减支出',
      yearJumpLabel: '跳转到年份',
      categories: {
        commonArea: '公共区域费用', misc: '其他'
      },
      roundingNote: '各类别金额已四舍五入到整数美元，因此可能与总额相差一美元。'
    },
    annual: {
      eyebrow: '会费信函',
      pageTitle: '会费信函 — Farrington Place HOA',
      backHome: '返回首页', printBtn: '打印此信函', requestCopy: '申请副本',
      parcelTag: '{parcels} 户 · {location}', title: '年度会费信函',
      kpiDuesLabel: '年度会费', kpiDueLabel: '截止日期', kpiLateLabel: '滞纳金', kpiParcelsLabel: '户数',
      greeting: '各位邻居：',
      paragraphs: [
        '{year} 年会费为每户 {amount}，请于 {dueDate} 前缴纳。到 {lateFeeAfterDate} 仍未缴纳，将收取 {lateFee} 滞纳金。',
        '我们 {parcels} 户的会费用于割草、日常维护以及两处公共区域的责任保险。',
        '协会不能解散，也不能移交给市政府。如果管理委员会需要依法追缴，相关费用由业主承担。'
      ],
      finLinkHeading: '年度财务',
      finLinkText: '查看每年的收入和支出，以及全额缴费的户数。',
      finLinkCta: '查看财务',
      payHeading: '缴费方式',
      payMethods: {
        messenger: 'HOA Messenger：通过应用缴费。请使用下方按钮注册或在线缴费。',
        check: '支票：请邮寄至 {address}。',
        bank: '银行网银或 ACH：请从您的银行账户付款。',
      },
      govHeading: '公共区域与管理委员会',
      govAreas: '公共区域：Farrington Drive 的水塔地块，以及 Dunwoody Court 尽头的车辆回转处。',
      govBoard: '{boardNames} 担任共同主席。',
      signoff: '感谢您共同维护 Farrington Place 的良好居住环境，',
      signature: 'Farrington Place HOA 管理委员会',
      payCta: '在线缴纳会费', signupCta: '注册 HOA Messenger'
    },
    documents: {
      pageTitle: '社区信息 — Farrington Place HOA',
      eyebrow: '通知与记录', title: '社区信息',
      pageSub: '通知、缴费说明和记录都集中在这里。如需此处未提供的信息，请发邮件向管理委员会索取。',
      readOnline: '阅读会费信函', contactBoard: '联系管理委员会', openMessenger: '在线缴纳会费',
      contactPrompt: '还需要其他信息？请给管理委员会发邮件。', contactBtn: '给管理委员会发邮件',
      openPdf: '打开 PDF',
      cityLink: '访问凯特灵市网站',
      docs: [
        { title: '{year} 年度会费信函', meta: '{letterMonthYear}', category: '会费信函', description: '会费金额、截止日期、缴费方式，以及年度财务链接。', href: 'annualletter.html', ctaType: 'read' },
        { title: 'HOA 公约', meta: 'PDF', category: '治理文件', description: 'Farrington Place 住宅的已登记公约。', href: 'assets/documents/Farrington%20Place%20HOA%20covenants.pdf', ctaType: 'pdf' },
        { title: '社区地块图', meta: 'PDF', category: '治理文件', description: 'Farrington Place 地块和公共区域的已登记地块图。', href: 'assets/documents/Farrington%20Place%20Plat.pdf', ctaType: 'pdf' },
        { title: '市政府拒绝承担 HOA 职责', meta: 'PDF', category: '治理文件', description: 'Kettering 市政府拒绝承担协会关于雨水滞留和公共区域维护职责的信函。', href: 'assets/documents/City%E2%80%99s%20Assumption%20of%20Farrington%20HOA%20Responsibilities.pdf', ctaType: 'pdf' },
        { title: '通过 HOA Messenger 缴纳会费', meta: '现已可用', category: '会费', description: '在线缴纳会费或创建您的 HOA Messenger 账户。{feeNote}付款时请填写您的街道地址。', href: '{payUrl}', ctaType: 'external', method: 'messenger' },
        { title: '支票缴费', meta: '现已可用', category: '会费', description: '请将支票寄至 {address}。', href: 'contact.html', ctaType: 'contact', method: 'check' },
        { title: '售房或产权公司查询', meta: '通过邮件', category: '售房', description: '请将房产地址发邮件给管理委员会，以获取该地块的会费状态。附上交割日期会很有帮助。', href: 'contact.html', ctaType: 'contact' },
        { title: '围栏、棚屋、泳池与扩建', meta: '凯特灵市', category: '许可与规定', description: '重大室外改造遵循凯特灵市的许可规定。上述 HOA 公约仍然适用。开始前请先向市政府咨询。', href: '{cityConstructionUrl}', ctaType: 'city' },
        { title: '会议纪要与其它记录', meta: '按需申请', category: '记录', description: '会议纪要和其它管理委员会记录不在网上公布。请发邮件向管理委员会申请副本。', href: 'contact.html', ctaType: 'contact' }
      ]
    },
    contact: {
      pageTitle: '联系 — Farrington Place HOA',
      eyebrow: '联系', title: '联系管理委员会',
      sub: '有关会费、公共区域或记录的疑问？请给管理委员会发邮件。请填写您的街道地址，以便我们找到您的住户。',
      emailLabel: '电子邮件', emailBtn: '给管理委员会发邮件',
      tipTitle: '有用信息', tipText: '请告诉我们您的街道地址和需求。如申请记录，请尽量写明文件名称或年份。',
      responseNote: '此邮箱由一位志愿参与 HOA 工作的邻居查看。回复时间可能有所不同，但我们会尽量在 24 小时内回复。',
      duesLabel: '缴纳会费', duesText: '缴费方式：{methods}。{addressNote}', duesBtn: '在线缴纳会费',
      mailLabel: '邮寄地址', mailNote: '请将支票和信件寄至此处。',
      titleLabel: '售房或产权公司', titleText: '请将房产地址发邮件给管理委员会，以获取该地块的会费状态。附上交割日期会很有帮助。'
    },
    welcome: {
      eyebrow: '欢迎资料包',
      pageTitle: '欢迎资料包 — Farrington Place HOA',
      title: 'Farrington Place HOA 欢迎资料包',
      downloadHeading: '下载本资料包',
      letterHeading: '欢迎信',
      greeting: '尊敬的业主：',
      letterParagraphs: [
        '欢迎来到 Farrington Place。很高兴您成为我们社区的一员。',
        'Farrington Place 业主协会（HOA）由一个小型邻里管理委员会负责。协会负责支付维护社区良好环境的共同费用。每位业主负责照看自己的房屋和院子。',
        '本资料包是一份简明指南，首先介绍您需要了解的基本信息。'
      ],
      duesHeading: '会费',
      duesBullets: [
        '会费为 <strong>{year} 年每户 {amount}</strong>。',
        '会费每年 <strong>{dueMonthDay}</strong> 到期。',
        '到 {lateFeeMonth}底仍未缴纳，将收取 <strong>{lateFee} 滞纳金</strong>。',
        '会费用于社区负责的两处公共区域，包括割草、施肥、保险和邮寄费用。'
      ],
      permitsHeading: '室外改造与许可',
      permitsText: '重大室外改造和扩建 — 围栏、棚屋、泳池及类似工程 — 遵循<strong>凯特灵市</strong>的许可规定。请先查看市政府信息：<a href="{cityConstructionUrl}" target="_blank" rel="noopener noreferrer">住宅建设许可</a>和<a href="{cityGuidesUrl}" target="_blank" rel="noopener noreferrer">您是否需要许可</a>。市规划与发展部门：<span class="ltr-content">{cityPhone}</span> · <a href="mailto:{cityEmail}">{cityEmail}</a>。HOA 公约仍然适用 — 请见社区信息。',
      stayHeading: '保持联系',
      stayBullets: [
        '电子邮件：<a href="mailto:{email}">{email}</a>',
        '邮寄地址：{address}'
      ],
      basicsHeading: '日常须知',
      basicsItems: [
        '<strong>垃圾与回收：</strong>周二上午，有时非常早 — 请在前一晚把垃圾桶放到路边。',
        '<strong>街道停车：</strong>根据凯特灵市规定允许停车。',
        '<strong>互联网：</strong>Spectrum 和 Altafiber 已开通，AT&T Fiber 正在完成建设。'
      ],
      closing: '欢迎加入我们的社区。',
      sincerely: '此致，',
      signoff: 'Farrington Place HOA 管理委员会',
      topHeading: '须知要点',
      topItems: [
        '<strong>会费为 {year} 年每户 {amount}。</strong> 每年 {dueMonthDay} 到期。',
        '<strong>请按时缴费。</strong> 到 {lateFeeMonth}底仍未缴纳，将收取 {lateFee} 滞纳金。',
        '<strong>我们社区共有 {parcels} 户住宅。</strong>',
        '<strong>您负责照看自己的房屋和院子。</strong> HOA 负责共同费用。',
        '<strong>会费用于两处公共区域。</strong> 包括割草、施肥、保险和邮寄费用。',
        '<strong>进行室外工程前，请先向凯特灵市咨询。</strong> 包括围栏、棚屋和泳池。请取得市政府要求的任何许可。',
        '<strong>HOA 由邻里管理。</strong> 管理委员会规模很小，由本社区居民组成。',
        '<strong>管理委员会随时提供帮助。</strong> 如对会费或社区有任何疑问，请给我们发邮件。',
        '<strong>请保留本资料包。</strong> 其中包含您需要的联系方式和缴费步骤。'
      ],
      neighborhoodHeading: '社区',
      mapAlt: 'Farrington Place 地图，显示 Farrington Drive、Glenn Abbey Drive 和 Dunwoody Court 上的 {parcels} 个住宅地块，以及两处公共区域。',
      mapCaption: 'Farrington Place 社区地图，包含 {parcels} 个住宅地块和两处公共区域。',
      mapEnlarge: '查看大图',
      neighborhoodParagraphs: [
        'Farrington Place 位于凯特灵市 Wilmington Pike 旁，在 Farrington Drive、Glenn Abbey Drive 和 Dunwoody Court 上共有 {parcels} 户住宅。',
        'HOA 拥有并维护两处公共区域。一处在 Glenn Abbey Drive 旁，另一处在 Dunwoody Court 尽头。地图上的数字是县政府的地块编号。'
      ],
      mapCredit: '地块线条来自凯特灵市地块数据。本图不是法定测量图。',
      contactsHeading: '联系信息与缴费方式',
      boardHeading: '管理委员会',
      boardName: '姓名',
      boardRole: '职务',
      roles: {
        coPresident: '共同主席'
      },
      addressHeading: 'HOA 邮寄地址',
      emailHeading: '电子邮件',
      payHeading: '缴纳会费的方式',
      payMethods: {
        messenger: 'HOA Messenger。通过应用缴费：<a href="{payUrl}">在线缴纳会费</a>，或<a href="{signupUrl}">注册 HOA Messenger</a>。',
        check: '支票。请邮寄至上方邮政信箱。',
        bank: '银行网银或 ACH。请通过您的银行付款。',
      }
    },
    notFound: {
      pageTitle: '页面未找到 — Farrington Place HOA', eyebrow: '页面未找到', title: '我们找不到该页面',
      text: '链接可能已过期或输入有误。请返回首页，或发邮件给管理委员会，我们会帮您找到所需内容。',
      homeBtn: '返回首页', contactBtn: '发邮件给管理委员会'
    }
  };
  root.HOA_TRANSLATION_PARTS = root.HOA_TRANSLATION_PARTS || {};
  root.HOA_TRANSLATION_PARTS.zh = part;
  if (typeof module !== 'undefined' && module.exports) module.exports = part;
})(typeof window !== 'undefined' ? window : globalThis);
