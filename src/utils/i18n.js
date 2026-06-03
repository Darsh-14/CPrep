import en from '../i18n/en.json';
import hi from '../i18n/hi.json';

const translations = { en, hi };
let currentLang = localStorage.getItem('cprep-lang') || 'en';

export function getLang() { return currentLang; }

export function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('cprep-lang', lang);
  document.body.setAttribute('data-lang', lang);
}

export function t(key) {
  const keys = key.split('.');
  let val = translations[currentLang];
  for (const k of keys) {
    if (val && val[k] !== undefined) val = val[k];
    else return key;
  }
  return val;
}

export function tBilingual(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  const localized = obj[currentLang];
  if (typeof localized === 'string' && !localized.includes('???')) {
    return localized;
  }
  return obj.en || localized || '';
}
