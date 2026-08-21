// Global holat (State)
const state = {
  products: [...productsData],
  cart: JSON.parse(localStorage.getItem('luxe_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('luxe_wishlist')) || [],
  users: JSON.parse(localStorage.getItem('luxe_users')) || [
    {
      id: 1,
      name: "Sardor Aliyev",
      email: "sardor@gmail.com",
      phone: "+998901234567",
      password: "password123",
      address: "Toshkent sh., Yunusobod tumani, 12-uy"
    }
  ],
  currentUser: JSON.parse(localStorage.getItem('luxe_current_user')) || null,
  ordersHistory: JSON.parse(localStorage.getItem('luxe_orders_history')) || [],
  theme: localStorage.getItem('luxe_theme') || 'light',
  currency: localStorage.getItem('luxe_currency') || 'UZS',
  activeCategory: 'all',
  searchQuery: '',
  sortBy: 'default',
  maxPrice: 40000000,
  activePromo: null,
  heroSlideIndex: 0,
  selectedProductForModal: null,
  selectedColor: null,
  selectedSize: null,
  modalQuantity: 1
};

const USD_RATE = 12600;

// Format Narx
function formatPrice(amount) {
  if (state.currency === 'USD') {
    const usd = (amount / USD_RATE).toFixed(2);
    return `$${Number(usd).toLocaleString()}`;
  }
  return `${amount.toLocaleString()} so'm`;
}

// Toast Xabar Ko'rsatish
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = {
    success: '<i class="fa-solid fa-circle-check"></i>',
    info: '<i class="fa-solid fa-circle-info"></i>',
    error: '<i class="fa-solid fa-triangle-exclamation"></i>',
    warning: '<i class="fa-solid fa-bell"></i>'
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `${icons[type] || icons.info} <span>${message}</span>`;

  container.appendChild(toast);

  // Animatsiya bilan ko'rsatish
  setTimeout(() => toast.classList.add('show'), 50);

  // 3.5 sekunddan so'ng o'chirish
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// Saqlash (LocalStorage)
function saveToStorage() {
  localStorage.setItem('luxe_cart', JSON.stringify(state.cart));
  localStorage.setItem('luxe_wishlist', JSON.stringify(state.wishlist));
  localStorage.setItem('luxe_users', JSON.stringify(state.users));
  localStorage.setItem('luxe_current_user', JSON.stringify(state.currentUser));
  localStorage.setItem('luxe_orders_history', JSON.stringify(state.ordersHistory));
  localStorage.setItem('luxe_theme', state.theme);
  localStorage.setItem('luxe_currency', state.currency);
}

// Dark/Light rejim
function initTheme() {
  if (state.theme === 'dark' || (!('luxe_theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    state.theme = 'dark';
  } else {
    document.documentElement.classList.remove('dark');
    state.theme = 'light';
  }
  updateThemeIcons();
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  if (state.theme === 'dark') {
    document.documentElement.classList.add('dark');
    showToast("Tungi rejim yoqildi", "info");
  } else {
    document.documentElement.classList.remove('dark');
    showToast("Kunduzgi rejim yoqildi", "info");
  }
  saveToStorage();
  updateThemeIcons();
}

function updateThemeIcons() {
  const icons = document.querySelectorAll('.theme-toggle-icon');
  icons.forEach(icon => {
    if (state.theme === 'dark') {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
    } else {
      icon.classList.remove('fa-sun');
      icon.classList.add('fa-moon');
    }
  });
}

// Valyuta o'zgartirish
function setCurrency(curr) {
  state.currency = curr;
  saveToStorage();
  renderAllProducts();
  renderFlashSale();
  renderCart();
  renderWishlist();
  updateHeaderBadges();
  showToast(`Valyuta ${curr} ga o'zgartirildi`, 'info');
}

// Hero Slayder
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  function showSlide(index) {
    state.heroSlideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === state.heroSlideIndex);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('bg-white', i === state.heroSlideIndex);
      dot.classList.toggle('w-8', i === state.heroSlideIndex);
      dot.classList.toggle('bg-white/40', i !== state.heroSlideIndex);
      dot.classList.toggle('w-2.5', i !== state.heroSlideIndex);
    });
  }

  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');

  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(state.heroSlideIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(state.heroSlideIndex + 1));

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => showSlide(i));
  });

  // Avtomatik o'tish
  setInterval(() => {
    showSlide(state.heroSlideIndex + 1);
  }, 6000);
}

// Flash Sale Taymer
function initFlashSaleTimer() {
  let time = 24 * 3600 - 1500; // 23 soat 35 daqiqa
  const hoursEl = document.getElementById('timer-hours');
  const minsEl = document.getElementById('timer-mins');
  const secsEl = document.getElementById('timer-secs');

  if (!hoursEl || !minsEl || !secsEl) return;

  setInterval(() => {
    if (time > 0) time--;
    const h = Math.floor(time / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = time % 60;

    hoursEl.innerText = h < 10 ? '0' + h : h;
    minsEl.innerText = m < 10 ? '0' + m : m;
    secsEl.innerText = s < 10 ? '0' + s : s;
  }, 1000);
}

// Mahsulot kartasi shabloni
function createProductCardHTML(p) {
  const isWishlisted = state.wishlist.includes(p.id);
  const discountBadge = p.discount ? `
    <span class="absolute top-3 left-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md z-10">
      -${p.discount}%
    </span>
  ` : '';

  const stars = Array.from({ length: 5 }, (_, i) => {
    return i < Math.floor(p.rating)
      ? '<i class="fa-solid fa-star text-amber-400 text-xs"></i>'
      : '<i class="fa-regular fa-star text-gray-300 dark:text-gray-600 text-xs"></i>';
  }).join('');

  return `
    <div class="product-card glass-card rounded-2xl overflow-hidden flex flex-col justify-between group relative" data-id="${p.id}">
      <div class="relative overflow-hidden bg-slate-100 dark:bg-slate-800/80 aspect-square">
        ${discountBadge}
        
        <button onclick="toggleWishlist(${p.id}, event)" 
          class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 hover:text-rose-500 hover:scale-110 flex items-center justify-center shadow-md transition-all z-10">
          <i class="${isWishlisted ? 'fa-solid text-rose-500' : 'fa-regular'} fa-heart"></i>
        </button>

        <img src="${p.image}" alt="${p.name}" 
          class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 cursor-pointer"
          onclick="openQuickView(${p.id})"
          loading="lazy">

        <!-- Tezkor ko'rish knopkasi -->
        <div class="absolute inset-x-3 bottom-3 flex gap-2 floating-quick-btn z-10">
          <button onclick="openQuickView(${p.id})" 
            class="flex-1 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-slate-800 dark:text-white py-2.5 px-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 shadow-lg hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 transition-all">
            <i class="fa-regular fa-eye"></i> Batafsil
          </button>
          <button onclick="quickAddToCart(${p.id}, event)" 
            class="w-10 h-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl flex items-center justify-center shadow-lg transition-transform active:scale-95">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>

      <div class="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between text-xs text-slate-400 dark:text-slate-400 mb-1">
            <span class="font-medium uppercase tracking-wider">${p.categoryName}</span>
            <div class="flex items-center gap-1">
              ${stars}
              <span class="font-semibold text-slate-700 dark:text-slate-300 ml-1">(${p.rating})</span>
            </div>
          </div>
          <h3 onclick="openQuickView(${p.id})" class="font-bold text-slate-800 dark:text-white text-sm line-clamp-2 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer transition-colors mb-2">
            ${p.name}
          </h3>
        </div>

        <div class="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-end justify-between">
          <div>
            <div class="text-base font-extrabold text-indigo-600 dark:text-indigo-400">
              ${formatPrice(p.price)}
            </div>
            ${p.oldPrice ? `<div class="text-xs text-slate-400 line-through">${formatPrice(p.oldPrice)}</div>` : ''}
          </div>
          <span class="text-[11px] font-medium px-2 py-0.5 rounded-full ${p.stock < 10 ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'}">
            ${p.stock < 10 ? `Kam qoldi (${p.stock})` : 'Mavjud'}
          </span>
        </div>
      </div>
    </div>
  `;
}

// Barcha mahsulotlarni filtrlash va chiqarish
function renderAllProducts() {
  const grid = document.getElementById('products-grid');
  const countEl = document.getElementById('products-count');
  if (!grid) return;

  let list = [...state.products];

  // Kategoriya filtri
  if (state.activeCategory !== 'all') {
    list = list.filter(p => p.category === state.activeCategory);
  }

  // Qidiruv filtri
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase().trim();
    list = list.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.categoryName.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q)
    );
  }

  // Narx diapazoni
  list = list.filter(p => p.price <= state.maxPrice);

  // Saralash
  if (state.sortBy === 'price-low') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-high') {
    list.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (state.sortBy === 'discount') {
    list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
  }

  if (countEl) {
    countEl.innerText = `${list.length} ta mahsulot topildi`;
  }

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-16 text-center">
        <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-indigo-50 dark:bg-slate-800 flex items-center justify-center text-indigo-500 text-3xl">
          <i class="fa-solid fa-magnifying-glass"></i>
        </div>
        <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-2">Mahsulot topilmadi</h3>
        <p class="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6 text-sm">
          Qidiruv mezonlarini o'zgartirib ko'ring yoki filtrlarni tozalang.
        </p>
        <button onclick="resetFilters()" class="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold text-sm hover:bg-indigo-700 transition-all shadow-md">
          Filtrlarni tozalash
        </button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(p => createProductCardHTML(p)).join('');
}

// Flash Sale bo'limi
function renderFlashSale() {
  const container = document.getElementById('flash-sale-grid');
  if (!container) return;

  const flashProducts = state.products.filter(p => p.isFlashSale);
  container.innerHTML = flashProducts.map(p => createProductCardHTML(p)).join('');
}

// Filtrlarni tozalash
function resetFilters() {
  state.activeCategory = 'all';
  state.searchQuery = '';
  state.sortBy = 'default';
  state.maxPrice = 40000000;

  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.value = 'default';

  const priceSlider = document.getElementById('price-slider');
  if (priceSlider) priceSlider.value = 40000000;
  
  const priceDisplay = document.getElementById('price-slider-display');
  if (priceDisplay) priceDisplay.innerText = formatPrice(40000000);

  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === 'all');
  });

  renderAllProducts();
  showToast("Filtrlar tozalandi", "info");
}

// Savat va Wishlist Badge'larini yangilash
function updateHeaderBadges() {
  const cartCountBadges = document.querySelectorAll('.cart-badge-count');
  const wishlistCountBadges = document.querySelectorAll('.wishlist-badge-count');

  const totalCartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalWishlistCount = state.wishlist.length;

  cartCountBadges.forEach(el => {
    el.innerText = totalCartCount;
    el.classList.toggle('hidden', totalCartCount === 0);
  });

  wishlistCountBadges.forEach(el => {
    el.innerText = totalWishlistCount;
    el.classList.toggle('hidden', totalWishlistCount === 0);
  });
}

// Wishlist (Sevimlilar) toggle
function toggleWishlist(productId, event) {
  if (event) event.stopPropagation();

  const index = state.wishlist.indexOf(productId);
  const product = state.products.find(p => p.id === productId);

  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast(`"${product?.name.slice(0, 22)}..." sevimlilardan olib tashlandi`, 'warning');
  } else {
    state.wishlist.push(productId);
    showToast(`"${product?.name.slice(0, 22)}..." sevimlilarga qo'shildi ❤️`, 'success');
  }

  saveToStorage();
  updateHeaderBadges();
  renderAllProducts();
  renderFlashSale();
  renderWishlist();
}

// Tezkor savatga qo'shish
function quickAddToCart(productId, event) {
  if (event) event.stopPropagation();

  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const defaultColor = product.colors ? product.colors[0] : null;
  const defaultSize = product.sizes ? product.sizes[0] : null;

  addToCart(product.id, 1, defaultColor, defaultSize);
}

// Savatga qo'shish asosiy funksiyasi
function addToCart(productId, quantity = 1, color = null, size = null) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = state.cart.findIndex(item => 
    item.id === productId && item.selectedColor === color && item.selectedSize === size
  );

  if (existingIndex > -1) {
    state.cart[existingIndex].quantity += quantity;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      selectedColor: color,
      selectedSize: size,
      quantity: quantity
    });
  }

  saveToStorage();
  updateHeaderBadges();
  renderCart();
  showToast(`"${product.name.slice(0, 20)}..." savatga qo'shildi! 🛒`, 'success');
}

// Savatdagi sonni o'zgartirish
function updateCartQuantity(index, delta) {
  if (!state.cart[index]) return;

  state.cart[index].quantity += delta;
  if (state.cart[index].quantity <= 0) {
    const item = state.cart[index];
    state.cart.splice(index, 1);
    showToast(`"${item.name.slice(0, 20)}..." savatdan o'chirildi`, 'info');
  }

  saveToStorage();
  updateHeaderBadges();
  renderCart();
}

// Savatdan o'chirish
function removeFromCart(index) {
  if (!state.cart[index]) return;
  const item = state.cart[index];
  state.cart.splice(index, 1);
  saveToStorage();
  updateHeaderBadges();
  renderCart();
  showToast(`"${item.name.slice(0, 20)}..." savatdan olib tashlandi`, 'info');
}

// Savatni tozalash
function clearCart() {
  if (state.cart.length === 0) return;
  state.cart = [];
  state.activePromo = null;
  saveToStorage();
  updateHeaderBadges();
  renderCart();
  showToast("Savat tozalandi", "info");
}

// Savatni chizish (Render Cart)
function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartDiscountEl = document.getElementById('cart-discount');
  const cartDeliveryEl = document.getElementById('cart-delivery');
  const cartTotalEl = document.getElementById('cart-total');
  const cartEmptyState = document.getElementById('cart-empty-state');
  const cartFooter = document.getElementById('cart-footer');

  if (!cartItemsContainer) return;

  if (state.cart.length === 0) {
    if (cartEmptyState) cartEmptyState.classList.remove('hidden');
    if (cartFooter) cartFooter.classList.add('hidden');
    cartItemsContainer.innerHTML = '';
    return;
  }

  if (cartEmptyState) cartEmptyState.classList.add('hidden');
  if (cartFooter) cartFooter.classList.remove('hidden');

  let subtotal = 0;

  cartItemsContainer.innerHTML = state.cart.map((item, index) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    return `
      <div class="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/50">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover bg-white dark:bg-slate-900 shrink-0">
        
        <div class="flex-1 min-w-0">
          <h4 class="font-bold text-sm text-slate-800 dark:text-white truncate">${item.name}</h4>
          <div class="flex items-center gap-2 text-xs text-slate-400 mt-1">
            ${item.selectedSize ? `<span>O'lcham: <b>${item.selectedSize}</b></span>` : ''}
            ${item.selectedColor ? `<span class="flex items-center gap-1">Rang: <span class="w-3 h-3 rounded-full inline-block border border-slate-300" style="background-color: ${item.selectedColor}"></span></span>` : ''}
          </div>
          <div class="text-sm font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
            ${formatPrice(item.price)}
          </div>
        </div>

        <div class="flex flex-col items-end gap-2 shrink-0">
          <button onclick="removeFromCart(${index})" class="text-slate-400 hover:text-rose-500 transition-colors text-sm">
            <i class="fa-solid fa-trash-can"></i>
          </button>
          
          <div class="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1">
            <button onclick="updateCartQuantity(${index}, -1)" class="text-slate-500 hover:text-indigo-600 font-bold px-1 text-xs">-</button>
            <span class="text-xs font-bold text-slate-800 dark:text-white w-4 text-center">${item.quantity}</span>
            <button onclick="updateCartQuantity(${index}, 1)" class="text-slate-500 hover:text-indigo-600 font-bold px-1 text-xs">+</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Hisob-kitoblar
  const deliveryFee = subtotal > 1000000 ? 0 : (subtotal > 0 ? 30000 : 0);
  let discountAmount = 0;

  if (state.activePromo) {
    discountAmount = Math.round((subtotal * state.activePromo.discountPercent) / 100);
  }

  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  if (cartSubtotalEl) cartSubtotalEl.innerText = formatPrice(subtotal);
  if (cartDeliveryEl) cartDeliveryEl.innerText = deliveryFee === 0 ? "Bepul" : formatPrice(deliveryFee);
  if (cartDiscountEl) {
    cartDiscountEl.innerText = discountAmount > 0 ? `-${formatPrice(discountAmount)}` : "0 so'm";
    cartDiscountEl.parentElement.classList.toggle('hidden', discountAmount === 0);
  }
  if (cartTotalEl) cartTotalEl.innerText = formatPrice(finalTotal);
}

// Promo kod qo'llash
function applyPromoCode() {
  const input = document.getElementById('promo-input');
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    showToast("Iltimos, promo kodni kiriting", "warning");
    return;
  }

  if (promoCodes[code]) {
    state.activePromo = promoCodes[code];
    showToast(`"${code}" kodi muvaffaqiyatli qo'llandi: ${promoCodes[code].label}! 🎉`, 'success');
    renderCart();
  } else {
    showToast("Noto'g'ri promo kod. Sinab ko'ring: PROMO10, BOMBA20 yoki YANGI", "error");
  }
}

// Wishlist Modalini chizish
function renderWishlist() {
  const container = document.getElementById('wishlist-items-container');
  const emptyState = document.getElementById('wishlist-empty-state');
  const footer = document.getElementById('wishlist-footer');
  if (!container) return;

  const wishlistProducts = state.products.filter(p => state.wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    if (emptyState) emptyState.classList.remove('hidden');
    if (footer) footer.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');
  if (footer) footer.classList.remove('hidden');

  container.innerHTML = wishlistProducts.map(p => `
    <div class="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/50">
      <img src="${p.image}" alt="${p.name}" class="w-16 h-16 rounded-xl object-cover bg-white dark:bg-slate-900 shrink-0">
      
      <div class="flex-1 min-w-0">
        <h4 class="font-bold text-sm text-slate-800 dark:text-white truncate">${p.name}</h4>
        <div class="text-sm font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
          ${formatPrice(p.price)}
        </div>
      </div>

      <div class="flex items-center gap-2 shrink-0">
        <button onclick="quickAddToCart(${p.id}); toggleWishlist(${p.id})" 
          class="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md">
          <i class="fa-solid fa-cart-plus"></i> Savatga
        </button>
        <button onclick="toggleWishlist(${p.id})" class="p-2 text-slate-400 hover:text-rose-500 transition-colors">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  `).join('');
}

// Wishlist'dagi barcha mahsulotlarni savatga ko'chirish
function addAllWishlistToCart() {
  if (state.wishlist.length === 0) return;

  state.wishlist.forEach(id => {
    const product = state.products.find(p => p.id === id);
    if (product) {
      addToCart(product.id, 1, product.colors ? product.colors[0] : null, product.sizes ? product.sizes[0] : null);
    }
  });

  state.wishlist = [];
  saveToStorage();
  updateHeaderBadges();
  renderWishlist();
  renderAllProducts();
  renderFlashSale();
  showToast("Barcha sevimlilar savatga qo'shildi! 🛒", "success");
}

// Quick View (Batafsil ko'rish modal) ochish
function openQuickView(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  state.selectedProductForModal = product;
  state.selectedColor = product.colors ? product.colors[0] : null;
  state.selectedSize = product.sizes ? product.sizes[0] : null;
  state.modalQuantity = 1;

  const modal = document.getElementById('quick-view-modal');
  const content = document.getElementById('quick-view-content');
  if (!modal || !content) return;

  const stars = Array.from({ length: 5 }, (_, i) => {
    return i < Math.floor(product.rating)
      ? '<i class="fa-solid fa-star text-amber-400 text-sm"></i>'
      : '<i class="fa-regular fa-star text-gray-300 dark:text-gray-600 text-sm"></i>';
  }).join('');

  content.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Rasm galereyasi -->
      <div>
        <div class="rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 aspect-square mb-3 relative">
          <img id="modal-main-img" src="${product.images[0] || product.image}" alt="${product.name}" class="w-full h-full object-cover">
          ${product.discount ? `<span class="absolute top-4 left-4 bg-rose-500 text-white font-bold px-3 py-1 rounded-full text-xs shadow-md">-${product.discount}% Chegirma</span>` : ''}
        </div>
        <div class="flex gap-3 overflow-x-auto pb-2">
          ${product.images.map((img, i) => `
            <button onclick="document.getElementById('modal-main-img').src='${img}'" class="w-16 h-16 rounded-xl overflow-hidden border-2 border-transparent hover:border-indigo-600 focus:border-indigo-600 transition-all shrink-0 bg-slate-100 dark:bg-slate-800">
              <img src="${img}" class="w-full h-full object-cover">
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Mahsulot ma'lumotlari -->
      <div class="flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1 rounded-full">${product.categoryName}</span>
            <div class="flex items-center gap-1.5">
              ${stars}
              <span class="text-sm font-bold text-slate-700 dark:text-slate-300">(${product.rating}) • ${product.reviewsCount} sharh</span>
            </div>
          </div>

          <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white mb-3">${product.name}</h2>
          
          <div class="flex items-baseline gap-3 mb-4">
            <span class="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">${formatPrice(product.price)}</span>
            ${product.oldPrice ? `<span class="text-base text-slate-400 line-through">${formatPrice(product.oldPrice)}</span>` : ''}
          </div>

          <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
            ${product.description}
          </p>

          <!-- Rang tanlash -->
          ${product.colors ? `
            <div class="mb-5">
              <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Rangni tanlang:</label>
              <div class="flex gap-3">
                ${product.colors.map(color => `
                  <button onclick="selectModalColor('${color}', this)" 
                    class="modal-color-btn w-8 h-8 rounded-full border-2 ${color === state.selectedColor ? 'border-indigo-600 scale-110 shadow-md' : 'border-white dark:border-slate-700'} transition-all"
                    style="background-color: ${color};">
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- O'lcham tanlash -->
          ${product.sizes ? `
            <div class="mb-6">
              <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">O'lcham / Variant:</label>
              <div class="flex flex-wrap gap-2">
                ${product.sizes.map(size => `
                  <button onclick="selectModalSize('${size}', this)" 
                    class="modal-size-btn px-4 py-2 rounded-xl text-xs font-bold border ${size === state.selectedSize ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'} hover:border-indigo-500 transition-all">
                    ${size}
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <!-- Miqdor va Qo'shish knopkalari -->
        <div class="pt-6 border-t border-slate-200 dark:border-slate-800">
          <div class="flex items-center gap-4 mb-4">
            <span class="text-sm font-bold text-slate-700 dark:text-slate-300">Miqdor:</span>
            <div class="flex items-center border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 px-3 py-1.5">
              <button onclick="changeModalQty(-1)" class="text-slate-500 hover:text-indigo-600 font-bold px-2">-</button>
              <span id="modal-qty-display" class="font-bold text-slate-800 dark:text-white px-3">1</span>
              <button onclick="changeModalQty(1)" class="text-slate-500 hover:text-indigo-600 font-bold px-2">+</button>
            </div>
            <span class="text-xs text-slate-400">Mavjud: ${product.stock} dona</span>
          </div>

          <div class="flex gap-3">
            <button onclick="addModalProductToCart()" class="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 transition-all">
              <i class="fa-solid fa-cart-plus"></i> Savatga qo'shish
            </button>
            <button onclick="buyNowFromModal()" class="flex-1 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-rose-500/25 transition-all">
              <i class="fa-solid fa-bolt"></i> Hozir sotib olish
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  if (modal) modal.classList.remove('active');
}

function selectModalColor(color, btn) {
  state.selectedColor = color;
  document.querySelectorAll('.modal-color-btn').forEach(b => {
    b.classList.remove('border-indigo-600', 'scale-110', 'shadow-md');
    b.classList.add('border-white', 'dark:border-slate-700');
  });
  btn.classList.remove('border-white', 'dark:border-slate-700');
  btn.classList.add('border-indigo-600', 'scale-110', 'shadow-md');
}

function selectModalSize(size, btn) {
  state.selectedSize = size;
  document.querySelectorAll('.modal-size-btn').forEach(b => {
    b.classList.remove('bg-indigo-600', 'text-white', 'border-indigo-600');
    b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-200', 'border-slate-200', 'dark:border-slate-700');
  });
  btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-200', 'border-slate-200', 'dark:border-slate-700');
  btn.classList.add('bg-indigo-600', 'text-white', 'border-indigo-600');
}

function changeModalQty(delta) {
  state.modalQuantity = Math.max(1, state.modalQuantity + delta);
  const qtyEl = document.getElementById('modal-qty-display');
  if (qtyEl) qtyEl.innerText = state.modalQuantity;
}

function addModalProductToCart() {
  if (!state.selectedProductForModal) return;
  addToCart(state.selectedProductForModal.id, state.modalQuantity, state.selectedColor, state.selectedSize);
  closeQuickView();
}

function buyNowFromModal() {
  if (!state.selectedProductForModal) return;
  addToCart(state.selectedProductForModal.id, state.modalQuantity, state.selectedColor, state.selectedSize);
  closeQuickView();
  openCheckoutModal();
}

// Drawerlarni boshqarish (Cart & Wishlist)
function openCartDrawer() {
  renderCart();
  const drawer = document.getElementById('cart-drawer');
  if (drawer) drawer.classList.add('active');
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (drawer) drawer.classList.remove('active');
}

function openWishlistDrawer() {
  renderWishlist();
  const drawer = document.getElementById('wishlist-drawer');
  if (drawer) drawer.classList.add('active');
}

function closeWishlistDrawer() {
  const drawer = document.getElementById('wishlist-drawer');
  if (drawer) drawer.classList.remove('active');
}

// ==================== AUTH VA FOYDALANUVCHILAR TIZIMI ====================

function initAuth() {
  const guestBtn = document.getElementById('auth-btn-guest');
  const userDropdown = document.getElementById('auth-user-dropdown-container');
  const avatarEl = document.getElementById('header-user-avatar');
  const nameEl = document.getElementById('header-user-name');
  const dropdownEmailEl = document.getElementById('dropdown-user-email');

  if (state.currentUser) {
    if (guestBtn) guestBtn.classList.add('hidden');
    if (userDropdown) userDropdown.classList.remove('hidden');

    const firstLetter = (state.currentUser.name || 'U').charAt(0).toUpperCase();
    const shortName = (state.currentUser.name || 'Foydalanuvchi').split(' ')[0];

    if (avatarEl) avatarEl.innerText = firstLetter;
    if (nameEl) nameEl.innerText = shortName;
    if (dropdownEmailEl) dropdownEmailEl.innerText = state.currentUser.email || state.currentUser.phone;
  } else {
    if (guestBtn) guestBtn.classList.remove('hidden');
    if (userDropdown) userDropdown.classList.add('hidden');
  }
}

function toggleUserDropdown(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('user-dropdown-menu');
  if (menu) menu.classList.toggle('hidden');
}

function openAuthModal(tab = 'login') {
  const modal = document.getElementById('auth-modal');
  if (!modal) return;
  switchAuthTab(tab);
  modal.classList.add('active');
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.remove('active');
}

function switchAuthTab(tab) {
  const loginTab = document.getElementById('auth-tab-login');
  const regTab = document.getElementById('auth-tab-register');
  const loginForm = document.getElementById('login-form-container');
  const regForm = document.getElementById('register-form-container');

  if (tab === 'login') {
    loginTab.className = "flex-1 py-2.5 rounded-xl text-xs font-black transition-all bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm";
    regTab.className = "flex-1 py-2.5 rounded-xl text-xs font-black transition-all text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white";
    loginForm.classList.remove('hidden');
    regForm.classList.add('hidden');
  } else {
    regTab.className = "flex-1 py-2.5 rounded-xl text-xs font-black transition-all bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm";
    loginTab.className = "flex-1 py-2.5 rounded-xl text-xs font-black transition-all text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white";
    regForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
  }
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const icon = btn.querySelector('i');

  if (input.type === 'password') {
    input.type = 'text';
    if (icon) {
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    }
  } else {
    input.type = 'password';
    if (icon) {
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    }
  }
}

function handleRegister(e) {
  e.preventDefault();

  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const password = document.getElementById('reg-password').value;
  const confirmPassword = document.getElementById('reg-confirm-password').value;

  if (password !== confirmPassword) {
    showToast("Kiritilgan parollar bir-biriga mos kelmadi!", "error");
    return;
  }

  // Mavjudligini tekshirish
  const existingUser = state.users.find(u => u.email.toLowerCase() === email.toLowerCase() || u.phone === phone);
  if (existingUser) {
    showToast("Ushbu email yoki telefon raqam allaqachon ro'yxatdan o'tgan!", "warning");
    return;
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    phone,
    password,
    address: ""
  };

  state.users.push(newUser);
  state.currentUser = newUser;
  saveToStorage();
  initAuth();
  closeAuthModal();

  showToast(`Tabriklaymiz, ${name}! Siz muvaffaqiyatli ro'yxatdan o'tdingiz. 15% chegirma kodi: YANGI 🎁`, "success");
}

function handleLogin(e) {
  e.preventDefault();

  const identifier = document.getElementById('login-identifier').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  const user = state.users.find(u => 
    (u.email.toLowerCase() === identifier || u.phone === identifier) && u.password === password
  );

  if (!user) {
    showToast("Email/Telefon yoki parol noto'g'ri!", "error");
    return;
  }

  state.currentUser = user;
  saveToStorage();
  initAuth();
  closeAuthModal();

  showToast(`Xush kelibsiz, ${user.name}! 👋`, "success");
}

function quickSocialLogin(provider) {
  let user = state.users.find(u => u.email === `${provider.toLowerCase()}@luxestore.uz`);
  if (!user) {
    user = {
      id: Date.now(),
      name: `${provider} Foydalanuvchisi`,
      email: `${provider.toLowerCase()}@luxestore.uz`,
      phone: "+998900000000",
      password: "sociallogin123",
      address: "Toshkent shahri"
    };
    state.users.push(user);
  }

  state.currentUser = user;
  saveToStorage();
  initAuth();
  closeAuthModal();
  showToast(`${provider} orqali tizimga muvaffaqiyatli kirildi! ✨`, "success");
}

function logoutUser() {
  state.currentUser = null;
  saveToStorage();
  initAuth();
  showToast("Hisobingizdan muvaffaqiyatli chiqdingiz", "info");
}

function openProfileModal() {
  if (!state.currentUser) {
    openAuthModal('login');
    return;
  }

  const modal = document.getElementById('profile-modal');
  const avatarEl = document.getElementById('profile-modal-avatar');
  const nameEl = document.getElementById('profile-modal-name');
  const emailEl = document.getElementById('profile-modal-email');
  const nameInput = document.getElementById('profile-name-input');
  const phoneInput = document.getElementById('profile-phone-input');
  const addressInput = document.getElementById('profile-address-input');

  if (!modal) return;

  const firstLetter = (state.currentUser.name || 'U').charAt(0).toUpperCase();
  if (avatarEl) avatarEl.innerText = firstLetter;
  if (nameEl) nameEl.innerText = state.currentUser.name;
  if (emailEl) emailEl.innerText = state.currentUser.email;

  if (nameInput) nameInput.value = state.currentUser.name || '';
  if (phoneInput) phoneInput.value = state.currentUser.phone || '';
  if (addressInput) addressInput.value = state.currentUser.address || '';

  modal.classList.add('active');
}

function closeProfileModal() {
  const modal = document.getElementById('profile-modal');
  if (modal) modal.classList.remove('active');
}

function updateUserProfile(e) {
  e.preventDefault();
  if (!state.currentUser) return;

  const name = document.getElementById('profile-name-input').value.trim();
  const phone = document.getElementById('profile-phone-input').value.trim();
  const address = document.getElementById('profile-address-input').value.trim();

  state.currentUser.name = name;
  state.currentUser.phone = phone;
  state.currentUser.address = address;

  // users arrayini ham yangilash
  const idx = state.users.findIndex(u => u.id === state.currentUser.id);
  if (idx > -1) {
    state.users[idx] = { ...state.currentUser };
  }

  saveToStorage();
  initAuth();
  closeProfileModal();
  showToast("Profilingiz ma'lumotlari muvaffaqiyatli saqlandi! ✅", "success");
}

function openOrdersModal() {
  const modal = document.getElementById('orders-modal');
  const container = document.getElementById('orders-history-container');
  if (!modal || !container) return;

  if (state.ordersHistory.length === 0) {
    container.innerHTML = `
      <div class="py-12 text-center">
        <div class="w-16 h-16 rounded-full bg-indigo-50 dark:bg-slate-800 text-indigo-500 flex items-center justify-center text-2xl mx-auto mb-3">
          <i class="fa-solid fa-box-open"></i>
        </div>
        <h4 class="font-bold text-slate-800 dark:text-white mb-1">Buyurtmalar mavjud emas</h4>
        <p class="text-xs text-slate-400 mb-4">Siz hali birorta ham buyurtma bermagansiz</p>
      </div>
    `;
  } else {
    container.innerHTML = state.ordersHistory.map(ord => `
      <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 space-y-3">
        <div class="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
          <div>
            <span class="font-mono font-bold text-sm text-indigo-600 dark:text-indigo-400">${ord.orderId}</span>
            <span class="text-xs text-slate-400 block">${ord.date}</span>
          </div>
          <span class="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 rounded-full text-xs font-bold">
            ${ord.status || 'Qabul qilindi'}
          </span>
        </div>

        <div class="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
          <div class="flex justify-between">
            <span>Manzil:</span>
            <span class="font-medium">${ord.address}</span>
          </div>
          <div class="flex justify-between">
            <span>To'lov turi:</span>
            <span class="font-bold text-slate-800 dark:text-white">${ord.paymentMethod}</span>
          </div>
          <div class="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-700 font-extrabold text-sm text-slate-900 dark:text-white">
            <span>Jami to'lov:</span>
            <span class="text-indigo-600 dark:text-indigo-400">${ord.total}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  modal.classList.add('active');
}

function closeOrdersModal() {
  const modal = document.getElementById('orders-modal');
  if (modal) modal.classList.remove('active');
}

// Checkout (Buyurtmani rasmiylashtirish)
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Buyurtma berish uchun avval savatga mahsulot qo'shing", "warning");
    return;
  }
  closeCartDrawer();
  const modal = document.getElementById('checkout-modal');
  if (!modal) return;

  // Agar foydalanuvchi tizimga kirgan bo'lsa, formani to'ldirish
  const nameInput = document.getElementById('checkout-name');
  const phoneInput = document.getElementById('checkout-phone');
  const addressInput = document.getElementById('checkout-address');

  if (state.currentUser) {
    if (nameInput) nameInput.value = state.currentUser.name || '';
    if (phoneInput) phoneInput.value = state.currentUser.phone || '';
    if (addressInput) addressInput.value = state.currentUser.address || '';
  }

  // Checkout xulosasini hisoblash
  const subtotal = state.cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const delivery = subtotal > 1000000 ? 0 : 30000;
  const discount = state.activePromo ? Math.round((subtotal * state.activePromo.discountPercent) / 100) : 0;
  const total = subtotal - discount + delivery;

  const summaryEl = document.getElementById('checkout-order-summary');
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
        <div class="flex justify-between">
          <span>Mahsulotlar (${state.cart.length} xil):</span>
          <span class="font-bold text-slate-800 dark:text-white">${formatPrice(subtotal)}</span>
        </div>
        ${discount > 0 ? `
          <div class="flex justify-between text-emerald-600 font-bold">
            <span>Chegirma (${state.activePromo.label}):</span>
            <span>-${formatPrice(discount)}</span>
          </div>
        ` : ''}
        <div class="flex justify-between">
          <span>Yetkazib berish:</span>
          <span class="font-bold text-slate-800 dark:text-white">${delivery === 0 ? "Bepul" : formatPrice(delivery)}</span>
        </div>
        <div class="border-t border-slate-200 dark:border-slate-700 pt-2 flex justify-between text-base font-extrabold text-indigo-600 dark:text-indigo-400">
          <span>Jami to'lov:</span>
          <span>${formatPrice(total)}</span>
        </div>
      </div>
    `;
  }

  modal.classList.add('active');
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  if (modal) modal.classList.remove('active');
}

// To'lovni yakunlash (Simulyatsiya)
function processOrder(e) {
  e.preventDefault();

  const name = document.getElementById('checkout-name').value.trim();
  const phone = document.getElementById('checkout-phone').value.trim();
  const address = document.getElementById('checkout-address').value.trim();
  const paymentMethod = document.querySelector('input[name="payment_method"]:checked')?.value || 'Payme';

  if (!name || !phone || !address) {
    showToast("Iltimos, barcha maydonlarni to'ldiring", "warning");
    return;
  }

  const submitBtn = document.getElementById('checkout-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Rasmiylashtirilmoqda...';
  }

  setTimeout(() => {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Buyurtmani tasdiqlash';
    }

    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const discount = state.activePromo ? Math.round((subtotal * state.activePromo.discountPercent) / 100) : 0;
    const delivery = subtotal > 1000000 ? 0 : 30000;
    const total = subtotal - discount + delivery;

    const orderData = {
      orderId,
      name,
      phone,
      address,
      paymentMethod,
      total: formatPrice(total),
      itemsCount: state.cart.reduce((s, i) => s + i.quantity, 0),
      date: new Date().toLocaleString('uz-UZ'),
      status: "Qabul qilindi"
    };

    // Tarixga qo'shish
    state.ordersHistory.unshift(orderData);

    closeCheckoutModal();
    openSuccessModal(orderData);

    // Savatni tozalash
    state.cart = [];
    state.activePromo = null;
    saveToStorage();
    updateHeaderBadges();
    renderCart();
  }, 1600);
}

// Success (Muvaffaqiyatli buyurtma) Modal
function openSuccessModal(orderData) {
  const modal = document.getElementById('success-modal');
  const detailsEl = document.getElementById('success-order-details');
  if (!modal || !detailsEl) return;

  detailsEl.innerHTML = `
    <div class="bg-slate-50 dark:bg-slate-800/70 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 text-left space-y-2 text-sm text-slate-700 dark:text-slate-200">
      <div class="flex justify-between font-bold pb-2 border-b border-slate-200 dark:border-slate-700">
        <span>Buyurtma raqami:</span>
        <span class="text-indigo-600 dark:text-indigo-400 font-mono">${orderData.orderId}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-400">Qabul qiluvchi:</span>
        <span class="font-semibold">${orderData.name}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-400">Telefon:</span>
        <span class="font-semibold">${orderData.phone}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-400">Yetkazish manzili:</span>
        <span class="font-semibold">${orderData.address}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-400">To'lov usuli:</span>
        <span class="font-semibold text-emerald-600">${orderData.paymentMethod}</span>
      </div>
      <div class="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-700 font-extrabold text-base">
        <span>To'langan summa:</span>
        <span class="text-indigo-600 dark:text-indigo-400">${orderData.total}</span>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function closeSuccessModal() {
  const modal = document.getElementById('success-modal');
  if (modal) modal.classList.remove('active');
}

// Newsletter
function handleNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById('newsletter-email');
  if (!input || !input.value.trim()) return;

  showToast("Obunangiz qabul qilindi! 10% chegirma kodi: YANGI", "success");
  input.value = '';
}

// ==================== 10. AI SHOPPING ASSISTANT (AQLLI MASLAHATCHI) ====================

function toggleAiChat() {
  const windowEl = document.getElementById('ai-chat-window');
  if (!windowEl) return;
  windowEl.classList.toggle('active');
  if (windowEl.classList.contains('active')) {
    const input = document.getElementById('ai-chat-input');
    if (input) setTimeout(() => input.focus(), 300);
  }
}

function clearAiChat() {
  const body = document.getElementById('ai-messages-body');
  if (!body) return;

  body.innerHTML = `
    <!-- Welcome Message -->
    <div class="flex items-start gap-2.5">
      <div class="w-7 h-7 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 text-white flex items-center justify-center text-xs shrink-0 mt-0.5 shadow">
        <i class="fa-solid fa-sparkles"></i>
      </div>
      <div class="bg-white dark:bg-slate-800 p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 dark:border-slate-700/60 text-slate-800 dark:text-slate-200 max-w-[85%] leading-relaxed space-y-2">
        <p>Assalomu alaykum! Men <b>Luxe AI</b> do'kon bo'yicha aqlli yordamchisiman. 🛍️</p>
        <p>Sizga mahsulot tanlash, chegirmalarni topish yoki narxlar bo'yicha yordam bera olaman. Nima qidiryapsiz?</p>
      </div>
    </div>

    <!-- Suggestion Chips Container -->
    <div id="ai-quick-suggestions" class="space-y-1.5 pt-1">
      <p class="text-[11px] font-bold text-slate-400">Tezkor savollar:</p>
      <div class="flex flex-wrap gap-1.5">
        <button onclick="sendQuickAiPrompt('Eng yaxshi smartfon qaysi?')" class="px-2.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-600 dark:text-indigo-300 font-semibold text-[11px] transition-all border border-indigo-200/50 dark:border-indigo-800/40">
          📱 Smartfonlar
        </button>
        <button onclick="sendQuickAiPrompt('Kun chegirmalari qanaqa?')" class="px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-300 font-semibold text-[11px] transition-all border border-rose-200/50 dark:border-rose-800/40">
          🔥 Chegirmalar
        </button>
        <button onclick="sendQuickAiPrompt('Erkaklar uchun sovg\'a tavsiya qil')" class="px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-600 dark:text-amber-300 font-semibold text-[11px] transition-all border border-amber-200/50 dark:border-amber-800/40">
          🎁 Sovg'alar
        </button>
        <button onclick="sendQuickAiPrompt('Qanday promo kodlar bor?')" class="px-2.5 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 dark:hover:bg-purple-900/60 text-purple-600 dark:text-purple-300 font-semibold text-[11px] transition-all border border-purple-200/50 dark:border-purple-800/40">
          🎟️ Promo kodlar
        </button>
      </div>
    </div>
  `;
  showToast("AI chat tozalandi", "info");
}

function sendQuickAiPrompt(text) {
  const input = document.getElementById('ai-chat-input');
  if (input) {
    input.value = text;
    processAiMessage(text);
  }
}

function simulateVoiceInput() {
  showToast("Ovoz tinglanmoqda... 🎙️ Gapiring", "info");
  const input = document.getElementById('ai-chat-input');
  if (!input) return;

  const samplePrompts = [
    "Menga eng yaxshi sport krossovkasini topib ber",
    "Kun chegirmalari haqida ma'lumot ber",
    "iPhone 15 Pro Max narxi qancha?",
    "Qanday promo kodlardan foydalansam bo'ladi?"
  ];

  const randomPrompt = samplePrompts[Math.floor(Math.random() * samplePrompts.length)];

  setTimeout(() => {
    input.value = randomPrompt;
    showToast(`Ovoz tanildi: "${randomPrompt}" ✨`, "success");
    processAiMessage(randomPrompt);
  }, 1200);
}

function handleAiInput(e) {
  e.preventDefault();
  const input = document.getElementById('ai-chat-input');
  if (!input) return;
  const message = input.value.trim();
  if (!message) return;

  processAiMessage(message);
  input.value = '';
}

function processAiMessage(query) {
  const body = document.getElementById('ai-messages-body');
  if (!body) return;

  // Foydalanuvchi xabari
  const userMsgEl = document.createElement('div');
  userMsgEl.className = "flex items-start justify-end gap-2.5";
  userMsgEl.innerHTML = `
    <div class="bg-indigo-600 text-white p-3.5 rounded-2xl rounded-tr-sm shadow-sm max-w-[85%] leading-relaxed font-medium">
      ${query}
    </div>
    <div class="w-7 h-7 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xs shrink-0 mt-0.5">
      <i class="fa-solid fa-user"></i>
    </div>
  `;
  body.appendChild(userMsgEl);

  // Yozayotgan animatsiyasi (Typing Indicator)
  const typingEl = document.createElement('div');
  typingEl.id = 'ai-typing-indicator';
  typingEl.className = "flex items-start gap-2.5";
  typingEl.innerHTML = `
    <div class="w-7 h-7 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 text-white flex items-center justify-center text-xs shrink-0 mt-0.5 shadow">
      <i class="fa-solid fa-sparkles"></i>
    </div>
    <div class="bg-white dark:bg-slate-800 p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 dark:border-slate-700/60 flex items-center gap-1.5">
      <span class="w-2 h-2 rounded-full bg-indigo-500 typing-dot"></span>
      <span class="w-2 h-2 rounded-full bg-purple-500 typing-dot"></span>
      <span class="w-2 h-2 rounded-full bg-pink-500 typing-dot"></span>
    </div>
  `;
  body.appendChild(typingEl);
  body.scrollTop = body.scrollHeight;

  // AI tahlili va javob qaytarish
  setTimeout(() => {
    typingEl.remove();
    const aiResponse = generateAiResponse(query);

    const botMsgEl = document.createElement('div');
    botMsgEl.className = "flex items-start gap-2.5";
    botMsgEl.innerHTML = `
      <div class="w-7 h-7 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 text-white flex items-center justify-center text-xs shrink-0 mt-0.5 shadow">
        <i class="fa-solid fa-sparkles"></i>
      </div>
      <div class="bg-white dark:bg-slate-800 p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 dark:border-slate-700/60 text-slate-800 dark:text-slate-200 max-w-[88%] leading-relaxed space-y-3">
        ${aiResponse}
      </div>
    `;
    body.appendChild(botMsgEl);
    body.scrollTop = body.scrollHeight;
  }, 900);
}

// AI Intellektual Javob Generator
function generateAiResponse(query) {
  const q = query.toLowerCase();

  // Mini mahsulot kartasi shabloni
  function renderAiProductCard(p) {
    return `
      <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/70 flex items-center gap-3">
        <img src="${p.image}" class="w-12 h-12 rounded-lg object-cover bg-white shrink-0">
        <div class="flex-1 min-w-0">
          <p class="font-bold text-[11px] text-slate-800 dark:text-white truncate">${p.name}</p>
          <div class="flex items-center gap-2 mt-0.5">
            <span class="text-xs font-black text-indigo-600 dark:text-indigo-400">${formatPrice(p.price)}</span>
            ${p.discount ? `<span class="text-[10px] font-bold text-rose-500">-${p.discount}%</span>` : ''}
          </div>
        </div>
        <button onclick="openQuickView(${p.id})" class="px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-lg transition-all shrink-0">
          Ko'rish
        </button>
      </div>
    `;
  }

  // 1. Promo kodlar va chegirmalar
  if (q.includes('promo') || q.includes('kod') || q.includes('kupon') || q.includes('aksiya') || q.includes('chegirma')) {
    return `
      <p>Bizda hozirgi kunda quyidagi <b>foydali promo kodlar</b> amal qilmoqda: 🎉</p>
      <ul class="space-y-1.5 pl-2">
        <li>🔥 <code class="bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 px-1.5 py-0.5 rounded font-bold">BOMBA20</code> — <b>20% maxsus chegirma</b></li>
        <li>🎁 <code class="bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 px-1.5 py-0.5 rounded font-bold">PROMO10</code> — <b>10% chegirma</b></li>
        <li>👑 <code class="bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 px-1.5 py-0.5 rounded font-bold">SUPER30</code> — <b>30% super chegirma</b></li>
        <li>✨ <code class="bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 px-1.5 py-0.5 rounded font-bold">YANGI</code> — <b>15% yangi xaridor chegirmasi</b></li>
      </ul>
      <p class="text-[11px] text-slate-400">Promo kodni savatchangizdagi maxsus maydonga kiritib qo'llashingiz mumkin!</p>
    `;
  }

  // 2. Smartfonlar & Texnika (iPhone, MacBook, Sony)
  if (q.includes('telefon') || q.includes('smartfon') || q.includes('iphone') || q.includes('apple') || q.includes('macbook') || q.includes('texnika') || q.includes('quloqchin') || q.includes('sony')) {
    const tech = state.products.filter(p => p.category === 'electronics');
    return `
      <p>Siz uchun eng zo'r elektronika va texnika mahsulotlari: 📱💻</p>
      <div class="space-y-2 mt-2">
        ${tech.slice(0, 3).map(p => renderAiProductCard(p)).join('')}
      </div>
      <p class="text-[11px] text-slate-400">Barcha qurilmalar 100% original va 1 yillik rasmiy kafolatga ega!</p>
    `;
  }

  // 3. Krossovkalar & Poyabzal (Nike, Adidas)
  if (q.includes('krossovka') || q.includes('poyabzal') || q.includes('oyoq') || q.includes('nike') || q.includes('adidas') || q.includes('sport')) {
    const shoes = state.products.filter(p => p.category === 'shoes');
    return `
      <p>Bizdagi eng mashhur va qulay sport poyabzallari: 👟⚡</p>
      <div class="space-y-2 mt-2">
        ${shoes.map(p => renderAiProductCard(p)).join('')}
      </div>
      <p class="text-[11px] text-slate-400">Barcha o'lchamlar (39 dan 45 gacha) mavjud!</p>
    `;
  }

  // 4. Parfyumeriya & Atirlar (Dior, Tom Ford)
  if (q.includes('atir') || q.includes('parfyum') || q.includes('dior') || q.includes('tom ford') || q.includes('hid') || q.includes('ifor')) {
    const perfumes = state.products.filter(p => p.category === 'perfume');
    return `
      <p>Eksklyuziv va uzoq saqlanuvchi original iforlar: 💎✨</p>
      <div class="space-y-2 mt-2">
        ${perfumes.map(p => renderAiProductCard(p)).join('')}
      </div>
    `;
  }

  // 5. Sovg'alar (Gifts)
  if (q.includes('sovg') || q.includes('podarka') || q.includes('bayram') || q.includes('erkak') || q.includes('ayol')) {
    const gifts = [
      state.products.find(p => p.id === 5), // Rolex
      state.products.find(p => p.id === 8), // Charm kamar
      state.products.find(p => p.id === 6)  // Tom Ford
    ].filter(Boolean);

    return `
      <p>Sovg'a uchun eng ajoyib va hashamatli variantlar: 🎁👑</p>
      <div class="space-y-2 mt-2">
        ${gifts.map(p => renderAiProductCard(p)).join('')}
      </div>
      <p class="text-[11px] text-slate-400">Sovg'abop maxsus qadoqlash bepul taqdim etiladi!</p>
    `;
  }

  // 6. Bog'lanish va Telefon raqami
  if (q.includes('telefon') && (q.includes('raqam') || q.includes('nomer') || q.includes('aloqa')) || q.includes('bog\'lan') || q.includes('kontakt') || q.includes('manzil')) {
    return `
      <p><b>Biz bilan bog'lanish ma'lumotlari:</b> 📞📍</p>
      <ul class="space-y-1.5 pl-2 mt-1">
        <li>📱 <b>Telefon:</b> <a href="tel:+998943212010" class="text-indigo-600 dark:text-indigo-400 font-bold underline">+998 (94) 321-20-10</a></li>
        <li>✉️ <b>Email:</b> info@luxestore.uz</li>
        <li>📍 <b>Manzil:</b> Toshkent sh., Amir Temur ko'chasi, 107</li>
        <li>⏰ <b>Ish vaqti:</b> 24/7 doimiy qo'llab-quvvatlash</li>
      </ul>
    `;
  }

  // 7. Yetkazib berish va to'lov shartlari
  if (q.includes('yetkaz') || q.includes('dostavka') || q.includes('to\'lov') || q.includes('tolov') || q.includes('qancha vaqt')) {
    return `
      <p><b>Yetkazib berish va To'lov shartlari:</b> 🚚💳</p>
      <ul class="space-y-1.5 pl-2 mt-1">
        <li>🚀 <b>Yetkazish muddati:</b> O'zbekiston bo'ylab 1-2 kun ichida uyingizgacha.</li>
        <li>📦 <b>Yetkazish narxi:</b> 1,000,000 so'mdan yuqori xaridlar uchun <b>MUTLAQO BEPUL</b> (aks holda 30,000 so'm).</li>
        <li>💳 <b>To'lov usullari:</b> Payme, Click, Uzum va Mahsulotni olganda naqd to'lash.</li>
        <li>📞 <b>Operator:</b> <a href="tel:+998943212010" class="text-indigo-600 dark:text-indigo-400 font-bold">+998 (94) 321-20-10</a></li>
      </ul>
    `;
  }

  // 7. Narx yoki Budjet bo'yicha qidiruv (masalan: 1 million, 500 ming, arzon)
  if (q.includes('arzon') || q.includes('ming') || q.includes('million')) {
    const sorted = [...state.products].sort((a, b) => a.price - b.price);
    return `
      <p>Eng hamyonbop va qulay narxdagi tanlovlarimiz: 🏷️</p>
      <div class="space-y-2 mt-2">
        ${sorted.slice(0, 3).map(p => renderAiProductCard(p)).join('')}
      </div>
    `;
  }

  // Umumiy aqlli javob (Fallback)
  const randomFeatured = state.products.filter(p => p.isFeatured).slice(0, 2);
  return `
    <p>Sizga yordam berishdan xursandman! Do'konimizda bugungi kunda <b>${state.products.length} xil premium mahsulot</b> mavjud. ✨</p>
    <p>Bugungi eng ko'p sotilayotgan top tovarlar:</p>
    <div class="space-y-2 mt-2">
      ${randomFeatured.map(p => renderAiProductCard(p)).join('')}
    </div>
    <p class="text-[11px] text-slate-400">Qaysi toifa yoki brend haqida ko'proq bilmoqchisiz?</p>
  `;
}

// Hodisalarni ulash (Event Listeners)
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initAuth();
  initHeroSlider();
  initFlashSaleTimer();
  updateHeaderBadges();
  renderAllProducts();
  renderFlashSale();

  // Kategoriya tugmalari
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active', 'bg-indigo-600', 'text-white'));
      btn.classList.add('active', 'bg-indigo-600', 'text-white');
      state.activeCategory = btn.dataset.category;
      renderAllProducts();
    });
  });

  // Qidiruv
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderAllProducts();
    });
  }

  // Saralash
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderAllProducts();
    });
  }

  // Narx slayderi
  const priceSlider = document.getElementById('price-slider');
  const priceDisplay = document.getElementById('price-slider-display');
  if (priceSlider && priceDisplay) {
    priceSlider.addEventListener('input', (e) => {
      state.maxPrice = Number(e.target.value);
      priceDisplay.innerText = formatPrice(state.maxPrice);
      renderAllProducts();
    });
  }

  // Valyuta selector
  const currencySelect = document.getElementById('currency-select');
  if (currencySelect) {
    currencySelect.value = state.currency;
    currencySelect.addEventListener('change', (e) => {
      setCurrency(e.target.value);
    });
  }

  // Foydalanuvchi menyusi tashqarisiga bosilganda yopish
  document.addEventListener('click', (e) => {
    const userDropdown = document.getElementById('auth-user-dropdown-container');
    const menu = document.getElementById('user-dropdown-menu');
    if (userDropdown && menu && !userDropdown.contains(e.target)) {
      menu.classList.add('hidden');
    }
  });

  // Modal va Drawerlarni tashqi qism bosilganda yopish
  document.querySelectorAll('.modal-backdrop, .drawer-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove('active');
      }
    });
  });
});
