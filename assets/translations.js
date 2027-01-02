// Keep all visible site copy in one catalog so the audit can check every locale.
// Fluent community speakers should review financial and governance copy before it goes live.
// Each locale entry lives in assets/translations/<locale>.js and is loaded before this file.
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  const LOCALES = ['en', 'es', 'fr', 'sw', 'rw', 'zh', 'ar'];
  if (typeof window === 'undefined' && typeof require === 'function') {
    for (const locale of LOCALES) require('./translations/' + locale + '.js');
  }
  const HOA_TRANSLATIONS = root.HOA_TRANSLATION_PARTS;

  const DATE_TRANSLATIONS = {
    en: {
      datePattern: '{month} {day}, {year}',
      monthYearPattern: '{month} {year}',
      monthDayPattern: '{month} {day}',
      monthNames: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    },
    sw: {
      datePattern: '{day} {month} {year}',
      monthYearPattern: '{month} {year}',
      monthDayPattern: '{day} {month}',
      monthNames: ['Januari', 'Februari', 'Machi', 'Aprili', 'Mei', 'Juni', 'Julai', 'Agosti', 'Septemba', 'Oktoba', 'Novemba', 'Desemba']
    },
    rw: {
      datePattern: '{day} {month} {year}',
      monthYearPattern: '{month} {year}',
      monthDayPattern: '{day} {month}',
      monthNames: ['Mutarama', 'Gashyantare', 'Werurwe', 'Mata', 'Gicurasi', 'Kamena', 'Nyakanga', 'Kanama', 'Nzeri', 'Ukwakira', 'Ugushyingo', 'Ukuboza']
    },
    es: {
      datePattern: '{day} de {month} de {year}',
      monthYearPattern: '{month} de {year}',
      monthDayPattern: '{day} de {month}',
      monthNames: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
    },
    zh: {
      datePattern: '{year}年{month}{day}日',
      monthYearPattern: '{year}年{month}',
      monthDayPattern: '{month}{day}日',
      monthNames: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    },
    fr: {
      datePattern: '{day} {month} {year}',
      monthYearPattern: '{month} {year}',
      monthDayPattern: '{day} {month}',
      monthNames: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
    },
    ar: {
      datePattern: '{day} {month} {year}',
      monthYearPattern: '{month} {year}',
      monthDayPattern: '{day} {month}',
      monthNames: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
    }
  };

  for (const [locale, dateTranslation] of Object.entries(DATE_TRANSLATIONS)) {
    Object.assign(HOA_TRANSLATIONS[locale], dateTranslation);
  }

  if (typeof window !== 'undefined') window.HOA_TRANSLATIONS = HOA_TRANSLATIONS;
  if (typeof module !== 'undefined' && module.exports) module.exports = HOA_TRANSLATIONS;
})();
