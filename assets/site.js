// Shared navigation, site-wide language switcher, and utility helpers for Farrington Place HOA
const SITE_STORAGE_KEY = 'fp_hoa_site_lang';

const siteTranslations = window.HOA_TRANSLATIONS;

function getCurrentLang() {
  try {
    const saved = localStorage.getItem(SITE_STORAGE_KEY);
    if (saved && siteTranslations[saved]) return saved;
  } catch (e) {}
  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const preference of preferences) {
    const language = preference.toLowerCase().split(/[-_]/)[0];
    if (siteTranslations[language]) return language;
  }
  return 'en';
}

function setSiteLanguage(lang) {
  if (!siteTranslations[lang]) lang = 'en';
  try {
    localStorage.setItem(SITE_STORAGE_KEY, lang);
  } catch (e) {}

  const translation = siteTranslations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = translation.direction;

  const shared = translation.shared;
  const cfg = window.HOA_CONFIG || {};
  const nextYear = cfg.upcomingDuesYear;
  const showNextYearNote = typeof nextYear === 'number' && cfg.dues && nextYear > cfg.dues.year;
  document.querySelectorAll('[data-site-i18n]').forEach((el) => {
    const key = el.getAttribute('data-site-i18n');
    if (shared[key] !== undefined) {
      el.textContent = window.interpolateSiteText(shared[key], {
        nextYear: new Intl.NumberFormat(translation.locale, { useGrouping: false }).format(nextYear || '')
      });
      if (key === 'nextYearNote') el.classList.toggle('hidden', !showNextYearNote);
    }
  });
  document.querySelectorAll('[data-site-aria]').forEach((el) => {
    const key = el.getAttribute('data-site-aria');
    if (shared[key] !== undefined) el.setAttribute('aria-label', shared[key]);
  });

  document.querySelectorAll('.site-lang-select').forEach((sel) => {
    sel.value = lang;
  });

  if (typeof window.applyPageTranslations === 'function') {
    window.applyPageTranslations(lang);
  }
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

window.getHoaDuesDates = function (cfg) {
  const dues = cfg && cfg.dues ? cfg.dues : {};
  return {
    dueDateISO: `${dues.year}-${pad2(dues.dueMonth)}-${pad2(dues.dueDay)}`,
    lateFeeAfterISO: `${dues.year}-${pad2(dues.lateFeeAfterMonth)}-${pad2(dues.lateFeeAfterDay)}`
  };
};

window.getHoaPaymentMethods = function (cfg) {
  if (!cfg || !cfg.payment || !Array.isArray(cfg.payment.methods)) return [];
  return cfg.payment.methods.filter((method) => typeof method === 'string');
};

window.getHoaPaymentMethodList = function (cfg, names, localeCode) {
  const methods = window.getHoaPaymentMethods(cfg)
    .map((method) => names && names[method])
    .filter(Boolean);
  if (methods.length === 0) return '';
  try {
    return new Intl.ListFormat(localeCode, { style: 'long', type: 'conjunction' }).format(methods);
  } catch (e) {
    return methods.join(', ');
  }
};

window.getHoaMessengerFeeValues = function (cfg, locale) {
  const fees = cfg && cfg.payment && cfg.payment.messengerFees ? cfg.payment.messengerFees : {};
  const localeCode = locale && locale.locale ? locale.locale : 'en-US';
  // Isolate each number (LRI..PDI) so percent/currency values keep their
  // order inside RTL sentences instead of reordering around '+' and '$'.
  const isolate = (text) => `\u2066${text}\u2069`;
  const formatPercent = (value) => {
    if (typeof value !== 'number' || !Number.isFinite(value)) return '';
    try {
      return isolate(new Intl.NumberFormat(localeCode, {
        style: 'percent',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(value / 100));
    } catch (e) {
      return isolate(`${value}%`);
    }
  };
  const formatUsd = (value) => {
    if (typeof value !== 'number' || !Number.isFinite(value)) return '';
    try {
      return isolate(new Intl.NumberFormat(localeCode, {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(value));
    } catch (e) {
      return isolate(`$${value}`);
    }
  };
  return {
    cardPercent: formatPercent(fees.cardPercent),
    cardFixedFee: formatUsd(fees.cardFixedUsd),
    echeckPercent: formatPercent(fees.echeckPercent),
    echeckFixedFee: formatUsd(fees.echeckFixedUsd)
  };
};

window.getHoaMessengerFeeNote = function (cfg, shared, locale) {
  if (!shared || typeof shared.onlinePaymentFeeNote !== 'string') return '';
  return window.interpolateSiteText(shared.onlinePaymentFeeNote, window.getHoaMessengerFeeValues(cfg, locale));
};

window.formatHoaDate = function (dateISO, locale) {
  const [year, month, day] = String(dateISO).split('-').map(Number);
  if (!year || !month || !day || !locale) return '';
  const number = new Intl.NumberFormat(locale.locale, { useGrouping: false });
  return window.interpolateSiteText(locale.datePattern, {
    year: number.format(year),
    month: locale.monthNames[month - 1] || '',
    day: number.format(day)
  });
};

window.formatHoaMonthYear = function (dateISO, locale) {
  const [year, month] = String(dateISO).split('-').map(Number);
  if (!year || !month || !locale || !locale.monthYearPattern) return '';
  const number = new Intl.NumberFormat(locale.locale, { useGrouping: false });
  return window.interpolateSiteText(locale.monthYearPattern, {
    year: number.format(year),
    month: locale.monthNames[month - 1] || ''
  });
};

window.formatHoaMonthDay = function (dateISO, locale) {
  const [year, month, day] = String(dateISO).split('-').map(Number);
  if (!year || !month || !day || !locale || !locale.monthDayPattern) return '';
  const number = new Intl.NumberFormat(locale.locale, { useGrouping: false });
  return window.interpolateSiteText(locale.monthDayPattern, {
    month: locale.monthNames[month - 1] || '',
    day: number.format(day)
  });
};

window.interpolateSiteText = function(value, values) {
  if (typeof value === 'string') {
    return value.replace(/\{([A-Za-z][A-Za-z0-9]*)\}/g, (placeholder, key) =>
      Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : placeholder
    );
  }
  if (Array.isArray(value)) return value.map((item) => window.interpolateSiteText(item, values));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [
      key,
      window.interpolateSiteText(item, values)
    ]));
  }
  return value;
};

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('mobile-menu-btn');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');
  if (!menu) return;
  const isHidden = menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !isHidden);
  if (btn) btn.setAttribute('aria-expanded', String(isHidden));
  if (openIcon) openIcon.classList.toggle('hidden', isHidden);
  if (closeIcon) closeIcon.classList.toggle('hidden', !isHidden);
}

function highlightActiveNav() {
  // Production serves clean URLs (/welcome) while local/GitHub Pages use
  // file names (/welcome.html); normalize both to the same page key.
  const segment = window.location.pathname.split('/').filter(Boolean).pop() || '';
  const page = segment.replace(/\.html$/i, '').toLowerCase();
  const map = {
    '': 'home',
    index: 'home',
    welcome: 'welcome',
    annualletter: 'letter',
    financials: 'financials',
    documents: 'documents',
    contact: 'contact'
  };
  const activeKey = map[page] || '';

  document.querySelectorAll('.nav-link, .nav-mobile-link').forEach((link) => {
    const isActive = link.dataset.nav === activeKey;
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
    link.classList.toggle('is-active', isActive);
  });
}

function resolveConfigPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function applyHoaConfigBindings() {
  const cfg = window.HOA_CONFIG;
  if (!cfg) return;

  document.querySelectorAll('[data-hoa-href]').forEach((el) => {
    const key = el.getAttribute('data-hoa-href');
    if (key === 'mailto') {
      el.setAttribute('href', `mailto:${cfg.email}`);
      return;
    }
    if (key === 'mailto-translation') {
      el.setAttribute('href', `mailto:${cfg.email}?subject=${encodeURIComponent('Website translation feedback')}`);
      return;
    }
    const val = resolveConfigPath(cfg, key);
    if (typeof val === 'string') el.setAttribute('href', val);
  });

  document.querySelectorAll('[data-hoa-text]').forEach((el) => {
    const key = el.getAttribute('data-hoa-text');
    const val = resolveConfigPath(cfg, key);
    if (val !== undefined && val !== null) el.textContent = String(val);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  applyHoaConfigBindings();
  highlightActiveNav();
  setSiteLanguage(getCurrentLang());
});
