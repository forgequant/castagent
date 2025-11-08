export const fmt = {
  num: (n) => new Intl.NumberFormat(undefined).format(n),
  weth: (x) => Number(x).toFixed(6),
  agnt: (x) => {
    const num = Number(x);
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
    return num.toFixed(0);
  },
  percent: (x) => Number(x).toFixed(2) + '%',
  date: (utc) => new Date(utc).toLocaleDateString(undefined, { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  }),
  datetime: (utc) => new Date(utc).toLocaleString(undefined, { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }),
  shortAddress: (addr) => `${addr.slice(0, 6)}...${addr.slice(-4)}`
};

export function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') {
      e.addEventListener(k.slice(2).toLowerCase(), v);
    } else {
      e.setAttribute(k, v);
    }
  });
  kids.forEach(k => k && e.append(k));
  return e;
}

export async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    console.error('Copy failed:', e);
    return false;
  }
}

export function skeleton(height = '20px') {
  return el('div', {
    class: 'skeleton',
    style: `height: ${height}; background: linear-gradient(90deg, rgba(0,213,255,0.1) 25%, rgba(122,0,255,0.1) 50%, rgba(0,213,255,0.1) 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; border-radius: 4px;`
  });
}

export function errorBanner(message) {
  return el('div', {
    class: 'error-banner',
    style: 'padding: 1.5rem; background: rgba(255,0,128,0.1); border: 1px solid var(--pink); border-radius: 12px; text-align: center; color: var(--pink);',
    text: message
  });
}

export function emptyState(message) {
  return el('div', {
    class: 'empty-state',
    style: 'padding: 3rem; text-align: center; color: var(--text-secondary);',
    text: message
  });
}

let currentLang = 'en';
let translations = {};

export function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
}

export function getLang() {
  return currentLang;
}

export function setTranslations(t) {
  translations = t;
}

export function t(key, fallback = key) {
  return translations[key] || fallback;
}

export function initLang() {
  return 'en';
}
