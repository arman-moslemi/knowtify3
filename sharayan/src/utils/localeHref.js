// دامنه‌های واقعی خودت رو بذار
export const DOMAIN_BY_LANG = {
    fa: "https://your-fa-domain.ir",
    en: "https://your-en-domain.com",
  };
  
  export const getLang = (i18n) => {
    const l = (i18n?.language || document.documentElement.lang || "fa").toLowerCase();
    return l.startsWith("en") ? "en" : "fa";
  };
  
  // path مثل "/signup" یا "/verifyEmail?step=1"
  export const localeHref = (i18n, pathOrUrl, opts = {}) => {
    // اگر لینک کامل بود، دست نزن
    if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  
    const lang = getLang(i18n);
    const base = DOMAIN_BY_LANG[lang];
    const u = new URL(pathOrUrl, base);
  
    if (opts.search) {
      const sp = new URLSearchParams(
        typeof opts.search === "string" ? opts.search.replace(/^\?/, "") : opts.search
      );
      sp.forEach((v, k) => u.searchParams.set(k, v));
    }
    if (opts.hash) u.hash = opts.hash.startsWith("#") ? opts.hash : `#${opts.hash}`;
  
    return u.toString();
  };
  