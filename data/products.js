/*
 * Edit this array to manage the catalog. SAMPLE prices/products must be replaced
 * before publishing for real orders. Use image paths under /images.
 */
window.MADAR_PRODUCTS = [
  // أسلاك — SAMPLE
  { id: 'wire-venus-1', name: 'سلك كهرباء 1.5 مم', category: 'أسلاك', brand: 'Venus فينوس', price: 18, unit: 'متر', image: 'images/product-placeholder.svg', description: 'سلك نحاس للاستخدامات الكهربائية.', inStock: true, featured: true }, // SAMPLE price
  { id: 'wire-sanchi-2', name: 'سلك كهرباء 2.5 مم', category: 'أسلاك', brand: 'Sanchi سانشي', price: 29.5, unit: 'متر', image: 'images/product-placeholder.svg', description: 'سلك كهرباء للاستخدام المنزلي.', inStock: true, featured: false }, // SAMPLE price
  { id: 'wire-kion-3', name: 'سلك كهرباء 4 مم', category: 'أسلاك', brand: 'Kion كيون', price: 43, unit: 'متر', image: 'images/product-placeholder.svg', description: 'سلك كهرباء بمقطع 4 مم.', inStock: false, featured: false }, // SAMPLE price
  // لمبات — SAMPLE
  { id: 'lamp-venus-1', name: 'لمبة ليد 9 وات', category: 'لمبات', brand: 'Venus فينوس', price: 55, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'لمبة ليد موفرة للطاقة.', inStock: true, featured: true }, // SAMPLE price
  { id: 'lamp-sanchi-2', name: 'لمبة ليد 12 وات', category: 'لمبات', brand: 'Sanchi سانشي', price: 72, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'إضاءة ليد للاستخدام اليومي.', inStock: true, featured: false }, // SAMPLE price
  { id: 'lamp-bticino-3', name: 'لمبة ليد 15 وات', category: 'لمبات', brand: 'Bticino بتشينو', price: null, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'لمبة ليد 15 وات.', inStock: true, featured: false },
  // بنلات — SAMPLE
  { id: 'panel-venus-1', name: 'بنل ليد دائري 18 وات', category: 'بنلات', brand: 'Venus فينوس', price: 180, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'بنل إضاءة سقفي دائري.', inStock: true, featured: true }, // SAMPLE price
  { id: 'panel-kion-2', name: 'بنل ليد مربع 24 وات', category: 'بنلات', brand: 'Kion كيون', price: 245, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'بنل ليد مربع بإضاءة قوية.', inStock: true, featured: false }, // SAMPLE price
  { id: 'panel-sanchi-3', name: 'بنل ليد 36 وات', category: 'بنلات', brand: 'Sanchi سانشي', price: 320, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'بنل ليد 36 وات.', inStock: false, featured: false }, // SAMPLE price
  // أطباق ليد — SAMPLE
  { id: 'led-dish-venus-1', name: 'طبق ليد دائري 6 وات', category: 'أطباق ليد', brand: 'Venus فينوس', price: 95, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'طبق ليد دائري للتركيب السطحي.', inStock: true, featured: true }, // SAMPLE price
  { id: 'led-dish-sanchi-2', name: 'طبق ليد مربع 12 وات', category: 'أطباق ليد', brand: 'Sanchi سانشي', price: 145, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'طبق ليد مربع 12 وات.', inStock: true, featured: false }, // SAMPLE price
  { id: 'led-dish-kion-3', name: 'طبق ليد 18 وات', category: 'أطباق ليد', brand: 'Kion كيون', price: 195, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'طبق ليد 18 وات.', inStock: true, featured: false }, // SAMPLE price
  // لقم ووشوش — SAMPLE
  { id: 'switch-bticino-1', name: 'وش مفرد أبيض', category: 'لقم ووشوش', brand: 'Bticino بتشينو', price: 38, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'وش مفرد بتصميم بسيط.', inStock: true, featured: true }, // SAMPLE price
  { id: 'switch-sanchi-2', name: 'لقمة بريزة', category: 'لقم ووشوش', brand: 'Sanchi سانشي', price: 52, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'لقمة بريزة للاستخدام المنزلي.', inStock: true, featured: false }, // SAMPLE price
  { id: 'switch-kion-3', name: 'وش مزدوج أبيض', category: 'لقم ووشوش', brand: 'Kion كيون', price: 64, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'وش مزدوج أبيض.', inStock: false, featured: false }, // SAMPLE price
  // إكسسوارات — SAMPLE
  { id: 'accessory-venus-1', name: 'شريط عازل كهربائي', category: 'إكسسوارات', brand: 'Venus فينوس', price: 22, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'شريط عازل للأعمال الكهربائية.', inStock: true, featured: true }, // SAMPLE price
  { id: 'accessory-sanchi-2', name: 'علبة توصيل', category: 'إكسسوارات', brand: 'Sanchi سانشي', price: 15, unit: 'قطعة', image: 'images/product-placeholder.svg', description: 'علبة توصيل كهربائية.', inStock: true, featured: false }, // SAMPLE price
  { id: 'accessory-bticino-3', name: 'ترامل توصيل', category: 'إكسسوارات', brand: 'Bticino بتشينو', price: 35, unit: 'طقم', image: 'images/product-placeholder.svg', description: 'طقم ترامل توصيل.', inStock: true, featured: false } // SAMPLE price
];
