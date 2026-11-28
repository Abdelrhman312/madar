(function () {
  'use strict'; const M = window.Madar;
  const search = document.getElementById('product-search'), brand = document.getElementById('brand-filter'), sort = document.getElementById('sort-filter');
  const grid = document.getElementById('products-grid'), empty = document.getElementById('products-empty');
  const params = new URLSearchParams(location.search);
  let activeCategory = M.cfg.categories.includes(params.get('category')) ? params.get('category') : '';
  const brandParam = M.cfg.brands.includes(params.get('brand')) ? params.get('brand') : '';
  brand.value = brandParam;
  function renderBrandOptions() { const selected = brand.value; brand.innerHTML = '<option value="">' + M.t('allBrands') + '</option>' + M.cfg.brands.map(b => '<option value="' + M.esc(b) + '">' + M.esc(M.brandName(b)) + '</option>').join(''); brand.value = selected; }
  function renderChips() {
    document.getElementById('category-chips').innerHTML = '<button type="button" class="chip ' + (!activeCategory ? 'active' : '') + '" data-category="">' + M.t('allProducts') + '</button>' + M.cfg.categories.map(c => '<button type="button" class="chip ' + (activeCategory === c ? 'active' : '') + '" data-category="' + M.esc(c) + '">' + M.esc(M.label(c)) + '</button>').join('');
  }
  function render() {
    let list = M.products.filter(p => {
      const q = search.value.trim().toLocaleLowerCase();
      const terms = [p.name, p.brand, p.category, p.description, M.productName(p), M.productDescription(p), M.brandName(p.brand), M.label(p.category)].join(' ').toLocaleLowerCase();
      return (!activeCategory || p.category === activeCategory) && (!brand.value || p.brand === brand.value) && (!q || terms.includes(q));
    });
    if (sort.value === 'low') list.sort((a, b) => (a.price === null ? Infinity : a.price) - (b.price === null ? Infinity : b.price));
    if (sort.value === 'high') list.sort((a, b) => (b.price === null ? -Infinity : b.price) - (a.price === null ? -Infinity : a.price));
    document.getElementById('results-count').textContent = M.t('countProducts') + ' ' + M.money(list.length);
    grid.innerHTML = list.map(p => '<article class="product-card ' + (!p.inStock ? 'is-out' : '') + '"><div class="product-image-wrap"><img class="product-image" src="' + M.esc(p.image) + '" alt="' + M.esc(M.productName(p)) + '" loading="lazy" onerror="this.onerror=null;this.src=\'images/product-placeholder.svg\'"><span class="product-brand">' + M.esc(M.brandName(p.brand)) + '</span>' + (!p.inStock ? '<span class="stock-tag">' + M.t('outOfStock') + '</span>' : '') + '</div><div class="product-info"><span class="product-category">' + M.esc(M.label(p.category)) + '</span><h2>' + M.esc(M.productName(p)) + '</h2><p class="product-description">' + M.esc(M.productDescription(p)) + '</p><div class="product-price">' + M.priceText(p) + '<span class="unit-label">' + M.t('perUnit') + ' ' + M.esc(M.label(p.unit)) + '</span></div><div class="product-actions"><div class="stepper" aria-label="' + M.t('quantity') + ' ' + M.esc(M.productName(p)) + '"><button type="button" data-step="-1" aria-label="' + M.t('decreaseQty') + '" ' + (!p.inStock ? 'disabled' : '') + '>−</button><input aria-label="' + M.t('quantity') + '" type="number" min="1" max="999" value="1" inputmode="numeric" ' + (!p.inStock ? 'disabled' : '') + '><button type="button" data-step="1" aria-label="' + M.t('increaseQty') + '" ' + (!p.inStock ? 'disabled' : '') + '>+</button></div><button class="button button-dark add-cart" type="button" data-add="' + M.esc(p.id) + '" ' + (!p.inStock ? 'disabled' : '') + '>' + M.t('addCart') + '</button><button class="button button-light buy-now" type="button" data-buy="' + M.esc(p.id) + '" ' + (!p.inStock ? 'disabled' : '') + '>' + M.t('buyNow') + '</button></div></div></article>').join('');
    empty.hidden = list.length !== 0; grid.hidden = list.length === 0;
  }
  document.getElementById('category-chips').addEventListener('click', e => { const b = e.target.closest('[data-category]'); if (!b) return; activeCategory = b.dataset.category; renderChips(); render(); });
  search.addEventListener('input', render); brand.addEventListener('change', render); sort.addEventListener('change', render);
  grid.addEventListener('click', e => {
    const card = e.target.closest('.product-card'); if (!card) return;
    const input = card.querySelector('input[type=number]');
    const step = e.target.closest('[data-step]');
    if (step) { input.value = Math.max(1, Math.min(999, (Number(input.value) || 1) + Number(step.dataset.step))); return; }
    const add = e.target.closest('[data-add]');
    if (add) { M.changeQty(add.dataset.add, Math.floor(Number(input.value)) || 1); add.textContent = M.t('addedCart'); setTimeout(() => { if (add.isConnected) add.textContent = M.t('addCart'); }, 1200); return; }
    const buy = e.target.closest('[data-buy]');
    if (buy) { const p = M.findProduct(buy.dataset.buy); if (p) M.openWhatsApp([{ product: p, qty: Math.max(1, Math.floor(Number(input.value) || 1)) }]); }
  });
  document.getElementById('reset-filters').addEventListener('click', () => { activeCategory = ''; brand.value = ''; search.value = ''; sort.value = 'default'; renderChips(); render(); });
  function refresh() { renderBrandOptions(); renderChips(); render(); }
  window.addEventListener('madar:languagechange', refresh); refresh();
})();
