(function () {
  'use strict';
  const M = window.Madar;
  const grid = document.getElementById('service-grid');
  function render() {
    const t = M.t;
    document.getElementById('hero-statement').textContent = t('homeValue');
    document.getElementById('phone-display').textContent = M.cfg.phone;
    document.getElementById('phone-link').href = 'tel:' + M.cfg.phone;
    grid.innerHTML = [1, 2, 3].map(i => '<article class="service-card"><span class="card-number">0' + i + '</span><h3>' + M.esc(t('service' + i)) + '</h3><p>' + M.esc(t('service' + i + 'Text')) + '</p></article>').join('');
    document.getElementById('category-grid').innerHTML = M.cfg.categories.map((c, i) => '<a class="category-card" href="products.html?category=' + encodeURIComponent(c) + '"><span class="category-icon" aria-hidden="true">' + ['ϟ', '☼', '▤', '◉', '▣', '⌁'][i % 6] + '</span><span>' + M.esc(M.label(c)) + '</span><b aria-hidden="true">' + (M.lang === 'en' ? '→' : '←') + '</b></a>').join('');
    document.getElementById('brand-strip').innerHTML = M.cfg.brands.map(b => '<a href="products.html?brand=' + encodeURIComponent(b) + '" class="brand-badge">' + M.esc(M.brandName(b)) + '<span aria-hidden="true">↖</span></a>').join('');
    document.getElementById('why-grid').innerHTML = [1, 2, 3, 4].map(i => '<div class="why-point"><span aria-hidden="true">✓</span><p>' + M.esc(t('why' + i)) + '</p></div>').join('');
  }
  render(); window.addEventListener('madar:languagechange', render);
})();
