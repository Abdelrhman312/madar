(function () {
  'use strict';
  const cfg = window.MADAR_CONFIG;
  const source = Array.isArray(window.MADAR_PRODUCTS) ? window.MADAR_PRODUCTS : [];
  const allowedCategories = cfg.categories;
  const allowedBrands = cfg.brands;
  const translations = window.MADAR_TRANSLATIONS || {};
  let lang = 'ar';
  try { lang = localStorage.getItem('madar-language') === 'en' ? 'en' : 'ar'; } catch (_) { /* Default to Arabic when storage is unavailable. */ }
  const t = key => (translations[lang] || translations.ar)[key] || key;
  const label = value => ((translations.labels || {})[lang] || {})[value] || value;
  const productName = p => lang === 'en' && translations.products[p.id] ? translations.products[p.id][0] : p.name;
  const productDescription = p => lang === 'en' && translations.products[p.id] ? translations.products[p.id][1] : (p.description || '');
  const brandName = value => lang === 'en' ? String(value).replace(/\s+(فينوس|سانشي|كيون|بتشينو)/, '') : value;
  const ids = new Set();
  const products = [];
  source.forEach((item, index) => {
    let issue = '';
    if (!item || typeof item !== 'object') issue = 'ليس كائناً صالحاً';
    else if (!item.id || !item.name || !item.category) issue = 'المعرف أو الاسم أو الفئة مفقودة';
    else if (ids.has(String(item.id))) issue = 'معرف مكرر';
    else if (!allowedCategories.includes(item.category)) issue = 'الفئة غير موجودة في الإعدادات';
    else if (!allowedBrands.includes(item.brand)) issue = 'العلامة التجارية غير موجودة في الإعدادات';
    else if (item.price !== null && (typeof item.price !== 'number' || !Number.isFinite(item.price) || item.price < 0)) issue = 'السعر يجب أن يكون رقماً موجباً أو null';
    else if (typeof item.inStock !== 'boolean') issue = 'حالة التوفر غير محددة';
    if (issue) { console.warn('تم تجاهل المنتج رقم ' + (index + 1) + ': ' + issue); return; }
    ids.add(String(item.id));
    products.push({ ...item, id: String(item.id), image: item.image || 'images/product-placeholder.svg', unit: item.unit || 'قطعة' });
  });

  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const money = (n) => new Intl.NumberFormat(lang === 'en' ? 'en-EG' : 'ar-EG', { maximumFractionDigits: 2 }).format(n);
  const priceText = (p) => p.price === null ? t('priceOnRequest') : '<bdi dir="ltr">' + money(p.price) + ' ' + esc(lang === 'en' ? 'EGP' : cfg.currency) + '</bdi>';
  function setLanguage(next) {
    lang = next === 'en' ? 'en' : 'ar';
    try { localStorage.setItem('madar-language', lang); } catch (_) { /* Language remains selected for this page. */ }
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => { const key = el.dataset.i18n; if (t(key)) el.textContent = t(key); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.placeholder = t(el.dataset.i18nPlaceholder));
    document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    const page = document.body.dataset.page;
    document.title = t(page === 'home' ? 'titleHome' : page === 'products' ? 'titleProducts' : 'titleCart');
    const desc = document.querySelector('meta[name="description"]'); if (desc) desc.content = t(page === 'home' ? 'descriptionHome' : page === 'products' ? 'descriptionProducts' : 'descriptionCart');
    const ogTitle = document.querySelector('meta[property="og:title"]'); if (ogTitle) ogTitle.content = document.title;
    const ogDescription = document.querySelector('meta[property="og:description"]'); if (ogDescription) ogDescription.content = desc ? desc.content : '';
    header(); footer();
    document.querySelectorAll('[data-wa-general]').forEach(a => { a.href = 'https://wa.me/' + encodeURIComponent(cfg.whatsapp) + '?text=' + encodeURIComponent(t('waGeneral')); a.setAttribute('aria-label', lang === 'en' ? 'Contact us on WhatsApp' : 'تواصل معنا عبر واتساب'); a.textContent = lang === 'en' ? 'WhatsApp' : 'واتساب'; });
    window.dispatchEvent(new CustomEvent('madar:languagechange', { detail: { language: lang } }));
  }
  const findProduct = (id) => products.find(p => p.id === String(id));
  const CART_KEY = 'madar-cart-v1';
  let memoryCart = {};
  function readCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && typeof obj === 'object' && !Array.isArray(obj)) memoryCart = obj;
      }
    } catch (_) { /* Private browsing or blocked storage: keep this tab's cart in memory. */ }
    const clean = {};
    Object.keys(memoryCart).forEach(id => {
      const p = findProduct(id), qty = Number(memoryCart[id]);
      if (p && p.inStock && Number.isInteger(qty) && qty > 0 && qty <= 999) clean[id] = qty;
    });
    memoryCart = clean;
    return { ...clean };
  }
  function saveCart(next) {
    memoryCart = next;
    try { localStorage.setItem(CART_KEY, JSON.stringify(next)); } catch (_) { /* In-memory fallback. */ }
    window.dispatchEvent(new CustomEvent('madar:cartchange', { detail: { ...next } }));
  }
  function changeQty(id, amount) {
    const p = findProduct(id); if (!p || !p.inStock) return;
    const cart = readCart(), qty = (cart[id] || 0) + amount;
    if (qty <= 0) delete cart[id]; else cart[id] = Math.min(999, qty);
    saveCart(cart);
  }
  function setQty(id, qty) {
    const p = findProduct(id); if (!p || !p.inStock) return;
    const cart = readCart(); qty = Math.max(0, Math.min(999, Math.floor(Number(qty) || 0)));
    if (qty) cart[id] = qty; else delete cart[id]; saveCart(cart);
  }
  function cartCount() { return Object.values(readCart()).reduce((a, b) => a + b, 0); }
  function syncBadges() {
    const count = cartCount();
    document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = money(count); el.hidden = count === 0; });
  }
  function header() {
    const page = document.body.dataset.page;
    document.getElementById('site-header').innerHTML = '<a class="skip-link" href="#main">' + t('skip') + '</a><header class="site-header"><div class="header-inner wrap"><a class="logo" href="index.html" aria-label="Madar"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#f2b84b"/><ellipse cx="32" cy="32" rx="30" ry="11" fill="none" stroke="#fff" stroke-width="2" transform="rotate(-25 32 32)"/><path d="m36 10-18 28h13l-4 17 20-30H34l2-15Z" fill="#13283b" stroke="#13283b" stroke-linejoin="round"/></svg><span class="logo-word">' + (lang === 'en' ? 'Madar' : 'مدار') + '<small>MADAR</small></span></a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="' + (lang === 'en' ? 'Open menu' : 'فتح القائمة') + '">☰</button><nav id="main-nav" class="main-nav" aria-label="' + (lang === 'en' ? 'Main navigation' : 'القائمة الرئيسية') + '"><a ' + (page === 'home' ? 'aria-current="page"' : '') + ' href="index.html">' + t('navHome') + '</a><a ' + (page === 'products' ? 'aria-current="page"' : '') + ' href="products.html">' + t('navProducts') + '</a><a href="index.html#contact">' + t('navContact') + '</a><a class="cart-link" ' + (page === 'cart' ? 'aria-current="page"' : '') + ' href="cart.html"><span aria-hidden="true">▣</span> ' + t('navCart') + ' <span class="cart-badge" data-cart-count hidden></span></a><button class="language-toggle" type="button" data-language-toggle aria-label="' + t('targetLanguage') + '">' + t('targetLanguage') + '</button></nav></div></header>';
    const button = document.querySelector('.menu-toggle'), nav = document.getElementById('main-nav');
    button.addEventListener('click', () => { const open = button.getAttribute('aria-expanded') === 'true'; button.setAttribute('aria-expanded', String(!open)); button.setAttribute('aria-label', open ? (lang === 'en' ? 'Open menu' : 'فتح القائمة') : (lang === 'en' ? 'Close menu' : 'إغلاق القائمة')); nav.classList.toggle('nav-open', !open); });
    document.querySelector('[data-language-toggle]').addEventListener('click', () => setLanguage(lang === 'ar' ? 'en' : 'ar'));
  }
  function footer() {
    document.getElementById('site-footer').innerHTML = '<footer class="site-footer"><div class="wrap footer-inner"><div><a class="footer-brand" href="index.html">' + (lang === 'en' ? 'Madar' : 'مدار') + ' <span>MADAR</span></a><p>' + (lang === 'en' ? 'Electrical Supplies, Contracting & General Works' : esc(cfg.name)) + '</p></div><div class="footer-links"><a href="products.html">' + t('footerProducts') + '</a><a href="index.html#contact">' + t('footerContact') + '</a><a href="tel:' + esc(cfg.phone) + '"><bdi dir="ltr">' + esc(cfg.phone) + '</bdi></a></div><small>© ' + new Date().getFullYear() + ' Madar. ' + t('rights') + '</small></div></footer>';
  }
  function waUrl(items, details = {}) {
    const lines = [t('waIntro'), ''];
    items.forEach(({ product: p, qty }, i) => {
      lines.push((i + 1) + ') ' + productName(p) + ' - ' + brandName(p.brand));
      lines.push(t('waQty') + ' ' + qty + ' ' + label(p.unit));
      lines.push(p.price === null ? t('waPrice') + ' ' + t('waAskPrice') : t('waPrice') + ' ' + money(p.price) + ' ' + (lang === 'en' ? 'EGP' : cfg.currency));
      lines.push('');
    });
    const priced = items.filter(x => x.product.price !== null);
    const total = priced.reduce((s, x) => s + x.product.price * x.qty, 0);
    lines.push(t('waTotal') + ' ' + money(total) + ' ' + (lang === 'en' ? 'EGP' : cfg.currency) + (priced.length !== items.length ? ' ' + t('waUnpriced') : ''));
    if (details.name) lines.push(t('waName') + ' ' + details.name);
    if (details.address) lines.push(t('waAddress') + ' ' + details.address);
    if (details.notes) lines.push(t('waNotes') + ' ' + details.notes);
    let message = lines.join('\n');
    if (message.length > 1800) {
      const short = [t('waIntro'), ''];
      items.forEach(({ product: p, qty }, i) => short.push((i + 1) + ') ' + productName(p) + ' - ' + brandName(p.brand) + '\n' + t('waQty') + ' ' + qty + ' ' + label(p.unit)));
      short.push('', t('waTotal') + ' ' + money(total) + ' ' + (lang === 'en' ? 'EGP' : cfg.currency) + (priced.length !== items.length ? ' ' + t('waUnpriced') : ''));
      message = short.join('\n');
      if (message.length > 1800) window.alert(t('waTooLong'));
      window.alert(t('waTrimmed'));
    }
    return 'https://wa.me/' + encodeURIComponent(cfg.whatsapp) + '?text=' + encodeURIComponent(message);
  }
  function openWhatsApp(items, details) {
    const url = waUrl(items, details);
    const tab = window.open(url, '_blank');
    if (tab) tab.opener = null;
    else window.location.href = url;
  }
  window.Madar = { cfg, products, esc, money, priceText, findProduct, readCart, saveCart, changeQty, setQty, cartCount, syncBadges, waUrl, openWhatsApp, t, label, productName, productDescription, brandName, get lang() { return lang; } };
  header(); footer(); syncBadges(); setLanguage(lang);
  window.addEventListener('storage', e => { if (e.key === CART_KEY) { readCart(); syncBadges(); window.dispatchEvent(new Event('madar:externalcartchange')); } });
  window.addEventListener('madar:cartchange', syncBadges);
})();
