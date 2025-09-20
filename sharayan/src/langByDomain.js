// src/langByDomain.js
export const DOMAIN_LANG_MAP = {
    "localhost": "fa",   // برای تست انگلیسی موقتاً کنش به "en"
    "127.0.0.1": "fa",
  
    // دامنه‌های واقعی:
    "example.ir": "fa",
    "www.example.ir": "fa",
    "example.com": "en",
    "www.example.com": "en"
  };
  
  export function detectLangByHost(hostname) {
    const host = (hostname || "").toLowerCase();
    if (DOMAIN_LANG_MAP[host]) return DOMAIN_LANG_MAP[host];
    const entry = Object.entries(DOMAIN_LANG_MAP)
      .find(([k]) => host === k || host.endsWith(`.${k}`));
    return entry ? entry[1] : "fa";
  }
  