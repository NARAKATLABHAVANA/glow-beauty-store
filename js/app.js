/**
 * Glow Beauty Store - Core Application Logic
 * Manages UI interactions, product grid rendering, category filters,
 * live search, modals (Login/Register, Cart drawer), mobile navbar,
 * and toast notifications.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Components
  initProductsGrid();
  initCategoryFilters();
  initSearch();
  initCartDrawer();
  initWishlistDrawer();
  initAuthModal();
  initMobileNav();
  initNewsletter();
  initProductChat();
  
  // Update cart UI from localStorage
  if (window.CartManager) {
    window.CartManager.updateUI();
  }
  if (window.WishlistManager) {
    window.WishlistManager.updateUI();
  }

  document.getElementById('productsGrid')?.addEventListener('click', (event) => {
    const thumbnail = event.target.closest('.product-view-thumb');
    if (!thumbnail) return;
    const card = thumbnail.closest('.product-card');
    const product = productsData.find(item => item.id === thumbnail.dataset.productId);
    if (!card || !product) return;
    const imageIndex = Number(thumbnail.dataset.imageIndex);
    const imageElement = card.querySelector('.product-img');
    const imageUrls = Array.isArray(product.imageUrls) ? product.imageUrls : [product.image];
    if (!imageElement || !imageUrls[imageIndex]) return;
    imageElement.src = imageUrls[imageIndex];
    card.querySelectorAll('.product-view-thumb').forEach(button => button.classList.remove('active'));
    thumbnail.classList.add('active');
  });
});

/**
 * Toast Notification Utility
 */
window.showToast = function (message, type = 'success') {
  let toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toastContainer';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast-message toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">✨</span>
    <span class="toast-text">${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('visible');
  });

  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3200);
};

/**
 * Render Product Cards into Grid
 */
function renderProducts(items) {
  const grid = document.getElementById('productsGrid');
  const countEl = document.getElementById('productsCount');

  if (!grid) return;

  if (countEl) {
    countEl.textContent = `Showing ${items.length} products`;
  }

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="no-products-state">
        <div class="empty-icon">💄</div>
        <h3>No matching products found</h3>
        <p>Try searching for different keywords or clear your active filter.</p>
        <button class="btn btn-secondary" onclick="resetFilters()">View All Products</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map(product => {
    const imageUrls = Array.isArray(product.imageUrls) && product.imageUrls.length
      ? product.imageUrls
      : [product.image];
    const thumbnails = imageUrls.length > 1 ? imageUrls.map((imageUrl, index) => `
      <button type="button"
        class="product-view-thumb ${index === 0 ? 'active' : ''}"
        data-product-id="${product.id}"
        data-image-index="${index}"
        aria-label="Show product image view ${index + 1}">
        <img src="${imageUrl}" alt="${product.name} view ${index + 1}">
      </button>
    `).join('') : '';
    const stockLabel = Number(product.stock) > 0
      ? `${product.stock} in stock`
      : 'Out of stock';
    const addButtonDisabled = Number(product.stock) <= 0 ? 'disabled' : '';
    const wishlisted = window.WishlistManager && window.WishlistManager.has(product.id);

    // Star generator
    const fullStars = Math.floor(product.rating);
    const halfStar = product.rating % 1 >= 0.5;
    let starsHtml = '★'.repeat(fullStars) + (halfStar ? '½' : '');

    return `
      <article class="product-card" data-id="${product.id}" data-category="${product.category}">
        <div class="product-img-wrapper">
          ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
          ${product.discount ? `<span class="product-discount-badge">${product.discount}</span>` : ''}
          <img 
            src="${imageUrls[0]}" 
            alt="${product.name}" 
            class="product-img" 
            loading="lazy" 
          />
          <button 
            type="button" 
            class="wishlist-btn ${wishlisted ? 'active' : ''}" 
            data-product-id="${product.id}"
            title="Add to wishlist" 
            onclick="toggleWishlist(this, '${product.id}')"
            aria-label="${wishlisted ? 'Remove from' : 'Add to'} wishlist"
            aria-pressed="${Boolean(wishlisted)}"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        <div class="product-details">
          <span class="product-brand">${product.brand}</span>
          <h3 class="product-title" title="${product.name}">${product.name}</h3>
          ${product.imageStatus === 'photo-pending'
            ? `<span class="placeholder-image-label">Photo pending: ${product.imagePath}</span>`
            : ''}

          <div class="product-rating-row">
            <span class="rating-badge">
              <span class="star-icon">★</span> ${product.rating}
            </span>
            <span class="reviews-count">(${product.reviewsCount.toLocaleString('en-IN')})</span>
          </div>

          <div class="product-price-row">
            <span class="current-price">₹${product.price.toLocaleString('en-IN')}</span>
            ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>` : ''}
          </div>
          <div class="product-stock ${Number(product.stock) <= 0 ? 'out-of-stock' : ''}">${stockLabel}</div>
          <div class="product-view-thumbnails" aria-label="Product image views">${thumbnails}</div>

          <button 
            type="button" 
            class="btn btn-add-cart" 
            onclick="CartManager.addItem('${product.id}')"
            ${addButtonDisabled}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            Add to Bag
          </button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.product-img').forEach(image => {
    const card = image.closest('.product-card');
    const product = items.find(item => item.id === card.dataset.id);
    const photoNotice = card.querySelector('.placeholder-image-label');
    let fallbackPhotoIndex = 0;
    if (!product) return;
    image.addEventListener('load', () => {
      if (image.naturalWidth > 0 && !image.src.startsWith('data:image/')) {
        if (photoNotice) photoNotice.hidden = true;
      }
    });
    image.addEventListener('error', () => {
      const fallbacks = Array.isArray(product.fallbackPhotoUrls) ? product.fallbackPhotoUrls : [];
      if (fallbackPhotoIndex < fallbacks.length) {
        image.src = fallbacks[fallbackPhotoIndex++];
        return;
      }
      image.src = makeMissingPhotoCard(product);
      image.alt = `Product photo needed for ${product.name}`;
    });
  });
  if (window.WishlistManager) window.WishlistManager.updateUI();
}

/**
 * Initialize Products Grid with full data
 */
function initProductsGrid() {
  if (typeof productsData !== 'undefined') {
    renderProducts(productsData);
  }
}

/**
 * Wishlist Toggle Feedback
 */
window.toggleWishlist = function(button, productId) {
  const isHearted = window.WishlistManager.toggle(productId);
  button.classList.toggle('active', isHearted);
  button.setAttribute('aria-pressed', String(isHearted));
  button.setAttribute('aria-label', `${isHearted ? 'Remove from' : 'Add to'} wishlist`);
  if (isHearted) {
    button.querySelector('svg').setAttribute('fill', '#e83a73');
    window.showToast('Saved to your Wishlist! 💖');
  } else {
    button.querySelector('svg').setAttribute('fill', 'none');
    window.showToast('Removed from Wishlist.');
  }
};

/**
 * Category Tabs Filter
 */
function initCategoryFilters() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  if (!filterTabs.length) return;

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.dataset.filter;
      applyFilters(filterValue);
    });
  });
}

function applyFilters(category) {
  let filtered = productsData;
  if (category && category !== 'all') {
    if (category === 'bestseller') {
      filtered = productsData.filter(p => p.tag === 'Bestseller' || p.rating >= 4.8);
    } else {
      filtered = productsData.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
  }

  // Also check if there's a search keyword active
  const searchInput = document.getElementById('navbarSearch');
  if (searchInput && searchInput.value.trim() !== '') {
    const keyword = searchInput.value.trim().toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(keyword) || 
      p.brand.toLowerCase().includes(keyword) ||
      p.category.toLowerCase().includes(keyword)
    );
  }

  renderProducts(filtered);
}

window.resetFilters = function() {
  const searchInput = document.getElementById('navbarSearch');
  if (searchInput) searchInput.value = '';

  const filterTabs = document.querySelectorAll('.filter-tab');
  filterTabs.forEach(t => t.classList.remove('active'));
  const allTab = document.querySelector('.filter-tab[data-filter="all"]');
  if (allTab) allTab.classList.add('active');

  renderProducts(productsData);
};

/**
 * Search Functionality
 */
function initSearch() {
  const searchInput = document.getElementById('navbarSearch');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    
    // Find active category
    const activeTab = document.querySelector('.filter-tab.active');
    const category = activeTab ? activeTab.dataset.filter : 'all';

    let results = productsData;
    if (category && category !== 'all') {
      if (category === 'bestseller') {
        results = results.filter(p => p.tag === 'Bestseller' || p.rating >= 4.8);
      } else {
        results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
      }
    }

    if (query) {
      results = results.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.description && p.description.toLowerCase().includes(query))
      );
    }

    renderProducts(results);
  });
}

/**
 * Cart Drawer Logic
 */
function initCartDrawer() {
  const cartTriggerBtns = document.querySelectorAll('.cart-trigger-btn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const closeCartBtn = document.getElementById('closeCartDrawer');
  const continueShoppingBtn = document.getElementById('continueShoppingBtn');
  const checkoutBtn = document.getElementById('cartCheckoutBtn');

  function openCart() {
    if (cartDrawer && cartOverlay) {
      cartDrawer.classList.add('open');
      cartOverlay.classList.add('open');
      document.body.classList.add('modal-open');
    }
  }

  function closeCart() {
    if (cartDrawer && cartOverlay) {
      cartDrawer.classList.remove('open');
      cartOverlay.classList.remove('open');
      document.body.classList.remove('modal-open');
    }
  }

  cartTriggerBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
  }));

  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
  if (continueShoppingBtn) continueShoppingBtn.addEventListener('click', closeCart);

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const items = CartManager.getItems();
      if (items.length === 0) { window.showToast('Your bag is empty! Add products to proceed.', 'error'); return; }
      closeCart();
      if (window.PaymentDemo) window.PaymentDemo.open();
      else window.showToast('Checkout is loading. Refresh and try again.', 'error');
    });
  }

  // Escape key to close cart
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartDrawer && cartDrawer.classList.contains('open')) {
      closeCart();
    }
  });
}

function initWishlistDrawer() {
  const trigger = document.getElementById('wishlistTriggerBtn');
  const drawer = document.getElementById('wishlistDrawer');
  const overlay = document.getElementById('wishlistOverlay');
  const closeButton = document.getElementById('closeWishlistDrawer');
  const items = document.getElementById('wishlistDrawerItems');

  function setOpen(open) {
    drawer?.classList.toggle('open', open);
    overlay?.classList.toggle('open', open);
    document.body.classList.toggle('modal-open', open);
  }

  trigger?.addEventListener('click', () => setOpen(true));
  closeButton?.addEventListener('click', () => setOpen(false));
  overlay?.addEventListener('click', () => setOpen(false));
  items?.addEventListener('click', event => {
    const removeButton = event.target.closest('[data-wishlist-remove]');
    if (removeButton) {
      WishlistManager.remove(removeButton.dataset.wishlistRemove);
      return;
    }
    const addButton = event.target.closest('[data-wishlist-add]');
    if (addButton) CartManager.addItem(addButton.dataset.wishlistAdd);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && drawer?.classList.contains('open')) setOpen(false);
  });
}

/**
 * Login & Register Modal Logic
 */
function initAuthModal() {
  const authModal = document.getElementById('authModal');
  const authOverlay = document.getElementById('authOverlay');
  const closeAuthBtn = document.getElementById('closeAuthModal');
  const openLoginBtns = document.querySelectorAll('.open-login-btn');
  const openRegisterBtns = document.querySelectorAll('.open-register-btn');

  const tabLogin = document.getElementById('authTabLogin');
  const tabRegister = document.getElementById('authTabRegister');
  const formLogin = document.getElementById('loginForm');
  const formRegister = document.getElementById('registerForm');
  const registerCodeStep = document.getElementById('registerCodeStep');
  const registerCodeInput = document.getElementById('registerCode');
  const registerSubmitBtn = document.getElementById('registerSubmitBtn');
  const authTabs = document.querySelector('.auth-tabs');
  const passwordResetFlow = document.getElementById('passwordResetFlow');
  const loginCodeStep = document.getElementById('loginCodeStep');
  const loginCodeInput = document.getElementById('loginCode');
  const loginSubmitBtn = document.getElementById('loginSubmitBtn');
  const forgotPasswordForm = document.getElementById('forgotPasswordForm');
  const resetPasswordForm = document.getElementById('resetPasswordForm');
  let loginChallengeStarted = false;
  let registrationChallengeStarted = false;

  function openAuth(mode = 'login') {
    if (!authModal || !authOverlay) return;

    if (mode === 'login') {
      switchTab('login');
    } else {
      switchTab('register');
    }

    authModal.classList.add('open');
    authOverlay.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeAuth() {
    if (!authModal || !authOverlay) return;
    authModal.classList.remove('open');
    authOverlay.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  function switchTab(mode) {
    authTabs.classList.remove('hidden');
    passwordResetFlow.classList.add('hidden');
    if (mode === 'login') {
      tabLogin.classList.add('active');
      tabRegister.classList.remove('active');
      formLogin.classList.remove('hidden');
      formRegister.classList.add('hidden');
    } else {
      tabRegister.classList.add('active');
      tabLogin.classList.remove('active');
      formRegister.classList.remove('hidden');
      formLogin.classList.add('hidden');
      resetLoginStage();
      resetRegistrationStage();
    }
  }

  function resetLoginStage() {
    loginChallengeStarted = false;
    loginCodeStep.classList.add('hidden');
    loginCodeInput.required = false;
    loginCodeInput.value = '';
    loginSubmitBtn.textContent = 'Sign In to Glow';
  }

  function resetRegistrationStage() {
    registrationChallengeStarted = false;
    registerCodeStep.classList.add('hidden');
    registerCodeInput.required = false;
    registerCodeInput.value = '';
    registerSubmitBtn.textContent = 'Create Account & Send Code';
  }

  openLoginBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openAuth('login');
  }));

  openRegisterBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openAuth('register');
  }));

  if (tabLogin) tabLogin.addEventListener('click', () => switchTab('login'));
  if (tabRegister) tabRegister.addEventListener('click', () => switchTab('register'));
  if (closeAuthBtn) closeAuthBtn.addEventListener('click', closeAuth);
  if (authOverlay) authOverlay.addEventListener('click', closeAuth);

  // Switch links inside forms
  const toRegisterLink = document.getElementById('switchRegisterLink');
  const toLoginLink = document.getElementById('switchLoginLink');

  if (toRegisterLink) toRegisterLink.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('register');
  });

  if (toLoginLink) toLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('login');
  });

  const forgotPasswordLink = document.getElementById('forgotPasswordLink');
  const backToLoginLink = document.getElementById('backToLoginLink');
  forgotPasswordLink.addEventListener('click', event => {
    event.preventDefault();
    document.getElementById('forgotEmail').value = document.getElementById('loginEmail').value.trim();
    formLogin.classList.add('hidden');
    formRegister.classList.add('hidden');
    authTabs.classList.add('hidden');
    passwordResetFlow.classList.remove('hidden');
    forgotPasswordForm.classList.remove('hidden');
    resetPasswordForm.classList.add('hidden');
  });
  backToLoginLink.addEventListener('click', event => {
    event.preventDefault();
    switchTab('login');
  });

  // Connect the forms to the Spring Boot authentication API.
  const apiBaseUrl = typeof window.GLOW_AUTH_API_BASE_URL === 'string'
    ? window.GLOW_AUTH_API_BASE_URL
    : 'http://localhost:8081';
  const apiUrl = `${apiBaseUrl}/api/auth`;
  let currentAccount = null;
  const safeAuthMessages = new Set([
    'An account with this email already exists.',
    'Request data is invalid. Check the email, password, and 6-digit code.',
    'Email or password is incorrect.',
    'The code is incorrect or has expired.',
    'Too many incorrect codes. Request a new code later.',
    'Please wait before requesting another code.',
    'Too many code requests. Try again later.',
    'Email is not configured. Set RESEND_API_KEY and MAIL_FROM, or complete the MAIL_* SMTP settings.',
    'Email could not be sent. Check the MAIL_* settings and try again.',
    'Email could not be prepared. Please try again.',
    'Email provider rejected the message. Check the email provider settings.',
    'Email provider could not be reached. Please try again.',
    'Email sending was interrupted. Please try again.'
  ]);
  const httpStatusNames = {
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    409: 'Conflict',
    413: 'Payload Too Large',
    415: 'Unsupported Media Type',
    422: 'Unprocessable Content',
    429: 'Too Many Requests',
    500: 'Internal Server Error',
    502: 'Bad Gateway',
    503: 'Service Unavailable',
    504: 'Gateway Timeout'
  };

  async function authRequest(endpoint, body) {
    let response;
    try {
      response = await window.GLOW_API.request(`${apiUrl}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
    } catch (error) {
      if (error && error.name === 'CsrfTokenError') throw error;
      throw new Error('Could not reach the authentication API (network or CORS error).');
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const backendMessage = data && (data.message || data.detail);
      if (typeof backendMessage === 'string' && safeAuthMessages.has(backendMessage)) {
        throw new Error(backendMessage);
      }
      const statusName = httpStatusNames[response.status];
      throw new Error(`Authentication request failed (HTTP ${response.status}${statusName ? ` ${statusName}` : ''}).`);
    }
    window.GLOW_API.invalidateCsrfToken();
    return data;
  }

  function updateAccountButtons(account) {
    currentAccount = account;
    if (window.CartManager) window.CartManager.setAccount(account);
    document.querySelectorAll('.open-login-btn, .open-register-btn').forEach(button => {
      button.hidden = Boolean(account);
    });
    document.querySelectorAll('.logout-btn').forEach(button => button.remove());
    if (account) {
      document.querySelectorAll('.header-actions').forEach(group => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn-auth-link logout-btn';
        button.textContent = `Sign out (${account.fullName || account.email})`;
        button.addEventListener('click', async () => {
          try {
            await window.CartManager.flushAccountData();
            const response = await window.GLOW_API.request(`${apiUrl}/logout`, { method: 'POST' });
            if (!response.ok) throw new Error('Sign out request failed.');
            window.GLOW_API.invalidateCsrfToken();
            updateAccountButtons(null);
            window.showToast('You have signed out.');
          } catch (error) {
            window.showToast(error && error.name === 'CsrfTokenError'
              ? error.message
              : 'Could not sign out. Is the backend running?', 'error');
          }
        });
        group.appendChild(button);
      });
    }
  }

  // Restore the account from the server session after a page refresh.
  window.GLOW_API.request(`${apiUrl}/me`)
    .then(response => response.ok ? response.json() : null)
    .then(account => updateAccountButtons(account))
    .catch(() => updateAccountButtons(null));

  if (formLogin) {
    formLogin.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;
      try {
        if (!loginChallengeStarted) {
          const result = await authRequest('login', { email, password });
          loginChallengeStarted = true;
          loginCodeStep.classList.remove('hidden');
          loginCodeInput.required = true;
          loginSubmitBtn.textContent = 'Verify & Sign In';
          loginCodeInput.focus();
          window.showToast(result.message);
          return;
        }

        const account = await authRequest('login/verify', {
          email,
          password,
          code: loginCodeInput.value.trim()
        });
        updateAccountButtons(account);
        closeAuth();
        formLogin.reset();
        resetLoginStage();
        window.showToast(`Welcome back, ${account.fullName || account.email}!`);
      } catch (error) {
        window.showToast(error.message, 'error');
      }
    });
  }

  document.getElementById('resendLoginCode').addEventListener('click', async () => {
    try {
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;
      const result = await authRequest('login', { email, password });
      window.showToast(result.message);
    } catch (error) {
      window.showToast(error.message, 'error');
    }
  });

  forgotPasswordForm.addEventListener('submit', async event => {
    event.preventDefault();
    const email = document.getElementById('forgotEmail').value.trim();
    try {
      const result = await authRequest('forgot-password', { email });
      document.getElementById('resetEmail').value = email;
      forgotPasswordForm.classList.add('hidden');
      resetPasswordForm.classList.remove('hidden');
      window.showToast(result.message);
    } catch (error) {
      window.showToast(error.message, 'error');
    }
  });

  document.getElementById('resendResetCode').addEventListener('click', async () => {
    try {
      const result = await authRequest('forgot-password', {
        email: document.getElementById('resetEmail').value
      });
      window.showToast(result.message);
    } catch (error) {
      window.showToast(error.message, 'error');
    }
  });

  resetPasswordForm.addEventListener('submit', async event => {
    event.preventDefault();
    const newPassword = document.getElementById('newPassword').value;
    if (newPassword !== document.getElementById('confirmNewPassword').value) {
      window.showToast('The passwords do not match.', 'error');
      return;
    }
    const email = document.getElementById('resetEmail').value;
    try {
      const result = await authRequest('reset-password', {
        email,
        code: document.getElementById('resetCode').value.trim(),
        newPassword
      });
      resetPasswordForm.reset();
      document.getElementById('loginEmail').value = email;
      document.getElementById('loginPassword').value = '';
      resetLoginStage();
      switchTab('login');
      window.showToast(result.message);
    } catch (error) {
      window.showToast(error.message, 'error');
    }
  });

  if (formRegister) {
    formRegister.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (registerSubmitBtn.disabled) return;
      registerSubmitBtn.disabled = true;
      const fullName = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const phone = document.getElementById('regPhone').value.trim();
      const password = document.getElementById('regPassword').value;
      try {
        if (!registrationChallengeStarted) {
          const result = await authRequest('register', { fullName, email, phone, password });
          registrationChallengeStarted = true;
          registerCodeStep.classList.remove('hidden');
          registerCodeInput.required = true;
          registerSubmitBtn.textContent = 'Verify Email & Create Account';
          registerCodeInput.focus();
          window.showToast(result.message);
          return;
        }

        const account = await authRequest('register/verify', {
          email,
          password,
          code: registerCodeInput.value.trim()
        });
        updateAccountButtons(account);
        closeAuth();
        formRegister.reset();
        resetRegistrationStage();
        window.showToast(`Welcome to Glow Beauty, ${account.fullName}!`);
      } catch (error) {
        if (error.message.includes('HTTP 409 Conflict')) {
          registrationChallengeStarted = true;
          registerCodeStep.classList.remove('hidden');
          registerCodeInput.required = true;
          registerSubmitBtn.textContent = 'Verify Email & Create Account';
          window.showToast('Account already exists. If it is not verified, click Send a new code. Otherwise, sign in.', 'error');
        } else {
          window.showToast(error.message, 'error');
        }
      } finally {
        registerSubmitBtn.disabled = false;
      }
    });
  }

  const resendRegisterCodeButton = document.getElementById('resendRegisterCode');
  resendRegisterCodeButton.addEventListener('click', async () => {
    if (resendRegisterCodeButton.disabled) return;
    resendRegisterCodeButton.disabled = true;
    try {
      const result = await authRequest('register/resend', {
        email: document.getElementById('regEmail').value.trim()
      });
      window.showToast(result.message);
    } catch (error) {
      window.showToast(error.message, 'error');
    } finally {
      resendRegisterCodeButton.disabled = false;
    }
  });
  // Escape key closes auth modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && authModal && authModal.classList.contains('open')) {
      closeAuth();
    }
  });
}

/**
 * Mobile Navigation Drawer
 */
function initMobileNav() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNavMenu = document.getElementById('mobileNavMenu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!hamburgerBtn || !mobileNavMenu) return;

  hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    mobileNavMenu.classList.toggle('open');
  });

  // Close mobile nav when clicking any link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('active');
      mobileNavMenu.classList.remove('open');
    });
  });
}

/**
 * Newsletter Form Simulation
 */
function initProductChat() {
  const launcher = document.getElementById('productChatLauncher');
  const panel = document.getElementById('productChatPanel');
  const closeButton = document.getElementById('closeProductChat');
  const form = document.getElementById('productChatForm');
  const input = document.getElementById('productChatInput');
  const messages = document.getElementById('productChatMessages');
  const languageSelect = document.getElementById('chatLanguage');
  const storedLanguage = localStorage.getItem('glow_beauty_chat_language');
  let lastMatchedProducts = [];

  if (!launcher || !panel || !form || !input || !messages) return;

  if (storedLanguage && ['en', 'te', 'hi', 'kn'].includes(storedLanguage)) {
    languageSelect.value = storedLanguage;
  }

  const translations = {
    en: {
      title: 'Product Chat', kicker: 'Glow Beauty Catalog',
      placeholder: 'Ask about products...', send: 'Send',
      welcome: 'Ask for a product, category, description, price, or stock.',
      launcher: 'Ask about products', found: 'Matching products', none: 'No matching products are in the catalog.',
      price: 'Price', stock: 'Stock', inStock: 'in stock', out: 'Out of stock',
      add: 'Add to Bag', description: 'Description', ask: 'Tell me more',
      under: 'The following products cost under',
      priceQuestion: 'Catalog details'
    },
    te: {
      title: 'ఉత్పత్తి చాట్', kicker: 'గ్లో బ్యూటీ కేటలాగ్',
      placeholder: 'ఉత్పత్తుల గురించి అడగండి...', send: 'పంపండి',
      welcome: 'ఉత్పత్తి పేరు, విభాగం, ధర లేదా స్టాక్ గురించి అడగండి.',
      launcher: 'ఉత్పత్తుల గురించి అడగండి', found: 'సరిపోలిన ఉత్పత్తులు', none: 'కేటలాగ్లో సరిపోలిన ఉత్పత్తులు లేవు.',
      price: 'ధర', stock: 'స్టాక్', inStock: 'అందుబాటులో ఉంది', out: 'స్టాక్ లేదు',
      add: 'బ్యాగ్లో జోడించండి', description: 'వివరణ', ask: 'మరిన్ని వివరాలు',
      under: 'ఈ ఉత్పత్తుల ధర రూ.',
      priceQuestion: 'కేటలాగ్ వివరాలు'
    },
    hi: {
      title: 'उत्पाद चैट', kicker: 'ग्लो ब्यूटी कैटलॉग',
      placeholder: 'उत्पादों के बारे में पूछें...', send: 'भेजें',
      welcome: 'उत्पाद का नाम, श्रेणी, मूल्य या स्टॉक पूछें।',
      launcher: 'उत्पादों के बारे में पूछें', found: 'मिलते-जुलते उत्पाद', none: 'कैटलॉग में कोई मिलता-जुलता उत्पाद नहीं मिला।',
      price: 'कीमत', stock: 'स्टॉक', inStock: 'उपलब्ध', out: 'स्टॉक खत्म',
      add: 'बैग में जोड़ें', description: 'विवरण', ask: 'और विवरण',
      under: 'इन उत्पादों की कीमत से कम या बराबर है',
      priceQuestion: 'कैटलॉग विवरण'
    },
    kn: {
      title: 'ಉತ್ಪನ್ನ ಚಾಟ್', kicker: 'ಗ್ಲೋ ಬ್ಯೂಟಿ ಕ್ಯಾಟಲಾಗ್',
      placeholder: 'ಉತ್ಪನ್ನಗಳ ಬಗ್ಗೆ ಕೇಳಿ...', send: 'ಕಳುಹಿಸಿ',
      welcome: 'ಉತ್ಪನ್ನದ ಹೆಸರು, ವರ್ಗ, ಬೆಲೆ ಅಥವಾ ಸ್ಟಾಕ್ ಕೇಳಿ.',
      launcher: 'ಉತ್ಪನ್ನಗಳ ಬಗ್ಗೆ ಕೇಳಿ', found: 'ಹೊಂದಾಣಿಕೆಯ ಉತ್ಪನ್ನಗಳು', none: 'ಕ್ಯಾಟಲಾಗ್ನಲ್ಲಿ ಹೊಂದಾಣಿಕೆಯ ಉತ್ಪನ್ನಗಳಿಲ್ಲ.',
      price: 'ಬೆಲೆ', stock: 'ಸ್ಟಾಕ್', inStock: 'ಲಭ್ಯವಿದೆ', out: 'ಸ್ಟಾಕ್ ಇಲ್ಲ',
      add: 'ಬ್ಯಾಗ್ಗೆ ಸೇರಿಸಿ', description: 'ವಿವರಣೆ', ask: 'ಇನ್ನಷ್ಟು ವಿವರಗಳು',
      under: 'ಈ ಉತ್ಪನ್ನಗಳ ಬೆಲೆ ಈ ಕೆಳಗಿರುತ್ತದೆ',
      priceQuestion: 'ಕ್ಯಾಟಲಾಗ್ ವಿವರಗಳು'
    }
  };

  function detectLanguage(text) {
    if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
    if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
    if (/[\u0900-\u097F]/.test(text)) return 'hi';
    if (/\b(lopu|chupinchu|dhani|molam|saripada)\b/i.test(text)) return 'te';
    if (/\b(dikhaye|kitni|kimat|dikhana|sasta|hindi)\b/i.test(text)) return 'hi';
    if (languageSelect) return languageSelect.value;
    return 'en';
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  }

  function normalize(text) {
    return String(text).toLowerCase()
      .replace(/[₹,\u0660-\u0669]/g, match => match === '₹' || match === ',' ? ' ' : '')
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function openChat() {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    input.focus();
  }

  function closeChat() {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
  }

  function setLanguage(language) {
    const copy = translations[language];
    languageSelect.value = language;
    localStorage.setItem('glow_beauty_chat_language', language);
    document.getElementById('productChatTitle').textContent = copy.title;
    document.querySelector('.product-chat-kicker').textContent = copy.kicker;
    document.getElementById('productChatWelcome').textContent = copy.welcome;
    input.placeholder = copy.placeholder;
    form.querySelector('button[type="submit"]').textContent = copy.send;
    launcher.querySelector('span:last-child').textContent = copy.launcher;
  }

  function getCategoryQuery(normalizedText) {
    const categories = {
      makeup: ['makeup', 'lipstick', 'lip gloss', 'foundation', 'mascara', 'eyeshadow', 'palette', 'cosmetic'],
      skincare: ['skincare', 'skin care', 'serum', 'cream', 'face oil', 'sunscreen', 'moisturizer', 'hydration'],
      haircare: ['haircare', 'hair care', 'hair oil', 'shampoo', 'hair', 'bhringraj'],
      fragrance: ['fragrance', 'perfume', 'eau de parfum', 'fragrant'],
      'bath-body': ['bath', 'body', 'soap', 'scrub'],
      'beauty-tools': ['beauty tool', 'brush', 'beauty tools'],
      'mens-grooming': ['men', 'mens', 'beard', 'shaving', 'trimmer', 'deodorant']
    };

    for (const [category, words] of Object.entries(categories)) {
      if (words.some(word => normalizedText.includes(normalize(word)))) return category;
    }
    return null;
  }

  function searchCatalog(question) {
    const normalizedQuestion = normalize(question);
    let matches = productsData.slice();
    const category = getCategoryQuery(normalizedQuestion);
    if (category) matches = matches.filter(product => product.category === category);

    const priceMatch = question.match(/(?:₹|\brs\b|\brupees?\b|\₹)\s*(\d+(?:,\d+)*)|(\d+(?:,\d+)*)\s*(?:₹|rupees?|rs)/i);
    const numericPrices = question.match(/\d+(?:,\d+)*/g);
    const limit = priceMatch
      ? Number((priceMatch[1] || priceMatch[2] || numericPrices?.[0] || '').replace(/,/g, ''))
      : numericPrices?.length ? Number(numericPrices[0].replace(/,/g, '')) : null;
    const wantsUnder = /\bunder\b|\bless\b|\bbelow\b|lopu|లోపు|tak|तक|se kam|ಕೆಳಗೆ|less than|maximum/i.test(question);

    if (limit && wantsUnder) {
      matches = matches.filter(product => Number(product.price) <= limit);
    }

    const words = normalizedQuestion
      .split(' ')
      .filter(word => word.length > 2)
      .filter(word => !['show', 'showme', 'find', 'price', 'cost', 'what', 'is', 'the', 'of', 'for', 'under', 'below', 'lipu', 'lopu', 'chupinchu', 'tell', 'me', 'product', 'products', 'available', 'stock', 'in'].includes(word));

    if (!category && words.length) {
      const ranked = matches.map(product => {
        const searchable = normalize(`${product.name} ${product.brand} ${product.category} ${product.description}`);
        const score = words.reduce((total, word) => total + (searchable.includes(word) ? 1 : 0), 0);
        return { product, score };
      }).filter(entry => entry.score > 0)
        .sort((a, b) => b.score - a.score);
      matches = ranked.map(entry => entry.product);
    }

    return matches.slice(0, 6);
  }

  function addMessage(text, role = 'assistant', cards = []) {
    const wrapper = document.createElement('div');
    wrapper.className = `chat-message chat-message-${role}`;
    const bubble = document.createElement('div');
    bubble.className = 'chat-message-bubble';
    bubble.textContent = text;
    wrapper.appendChild(bubble);

    if (cards.length) {
      const cardContainer = document.createElement('div');
      cardContainer.className = 'chat-product-results';
      cards.forEach(product => {
        const card = document.createElement('article');
        card.className = 'chat-product-card';
        card.innerHTML = `
          <img src="${escapeHtml(product.image || '')}" alt="${escapeHtml(product.name)}">
          <div>
            <strong>${escapeHtml(product.name)}</strong>
            <span>${escapeHtml(product.brand)}</span>
            <p>${escapeHtml(translations[detectLanguage(input.value)].price)}: ₹${Number(product.price).toLocaleString('en-IN')}</p>
            <p>${escapeHtml(Number(product.stock) > 0 ? `${product.stock} ${translations[detectLanguage(input.value)].inStock}` : translations[detectLanguage(input.value)].out)}</p>
            ${product.imageStatus === 'photo-needed'
              ? '<small>Product photo not available</small>'
              : ''}
            ${product.description ? `<small>${escapeHtml(product.description)}</small>` : ''}
            ${Number(product.stock) > 0
              ? `<button type="button" data-chat-add="${escapeHtml(product.id)}">${escapeHtml(translations[detectLanguage(input.value)].add)}</button>`
              : ''}
          </div>`;
        cardContainer.appendChild(card);
      });
      wrapper.appendChild(cardContainer);
    }

    messages.appendChild(wrapper);
    messages.scrollTop = messages.scrollHeight;
  }

  function handleQuestion(question) {
    const language = detectLanguage(question);
    const copy = translations[language];
    addMessage(question, 'user');
    const matches = searchCatalog(question);
    lastMatchedProducts = matches;

    if (!matches.length) {
      addMessage(copy.none);
      return;
    }

    const limit = (question.match(/\d+/g) || []).map(Number).find(number => number >= 50);
    const wantsUnder = /\bunder\b|\bless\b|\bbelow\b|lopu|లోపు|tak|तक|se kam|ಕೆಳಗೆ/i.test(question);
    const heading = wantsUnder && limit
      ? `${copy.under} ${language === 'en' ? '₹' : '₹'}${limit.toLocaleString('en-IN')}.`
      : `${copy.found}:`;
    addMessage(heading, 'assistant', matches);
  }

  launcher.addEventListener('click', openChat);
  closeButton.addEventListener('click', closeChat);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && panel.classList.contains('open')) closeChat();
  });
  languageSelect.addEventListener('change', () => setLanguage(languageSelect.value));

  panel.addEventListener('click', (event) => {
    const suggestion = event.target.closest('[data-chat-suggestion]');
    if (suggestion) {
      input.value = suggestion.dataset.chatSuggestion;
      form.requestSubmit();
      return;
    }
    const addButton = event.target.closest('[data-chat-add]');
    if (addButton && window.CartManager) {
      window.CartManager.addItem(addButton.dataset.chatAdd);
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    handleQuestion(question);
  });

  setLanguage(detectLanguage(localStorage.getItem('glow_beauty_chat_language') || 'en'));
}

function initNewsletter() {
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      if (emailInput && emailInput.value) {
        window.showToast('Thank you for subscribing! Check your inbox for GLOW20 coupon. 💌');
        emailInput.value = '';
      }
    });
  }
}


/* Razorpay test payment checkout. */
(() => {
  const overlay = document.getElementById('checkoutOverlay');
  const modal = document.getElementById('checkoutModal');
  const form = document.getElementById('checkoutForm');
  const formView = document.getElementById('checkoutFormView');
  const successView = document.getElementById('orderSuccessView');
  if (!overlay || !modal || !form) return;

  const apiBase = (typeof window.GLOW_AUTH_API_BASE_URL === 'string'
    ? window.GLOW_AUTH_API_BASE_URL
    : 'http://localhost:8081').replace(/\/$/, '');
  const checkoutButton = form.querySelector('button[type="submit"]');
  const paymentMethodInputs = form.querySelectorAll('input[name="paymentMethod"]');

  const safePaymentMessages = new Set([
    'Razorpay TEST keys are not configured on the backend.',
    'Your cart is empty.',
    'A product may appear only once in the cart.',
    'The cart contains an unknown product.',
    'The cart amount is too large.',
    'Razorpay could not create a test order. Check the test keys and try again.',
    'Razorpay returned an unexpected test order.',
    'Order not found.',
    'Cash on Delivery orders cannot be marked paid through Razorpay verification.',
    'This order has already been paid.',
    'This order is not awaiting payment.',
    'The Razorpay order does not match.',
    'Payment signature verification failed.',
    'Razorpay payment details do not match this order.',
    'Could not confirm the Razorpay test payment.',
    'Invalid Razorpay payment ID.',
    'Razorpay has not captured this test payment.',
    'Could not save the order items.'
  ]);

  function updateCheckoutButton() {
    const selected = form.querySelector('input[name="paymentMethod"]:checked')?.value;
    checkoutButton.textContent = selected === 'cod'
      ? 'Place Cash on Delivery Order'
      : 'Pay with Razorpay (TEST)';
  }

  function showOrderSuccess({ receipt, payment, amount, status, title, message }) {
    document.getElementById('confirmedOrderId').textContent = receipt;
    document.getElementById('confirmedPayment').textContent = payment;
    document.getElementById('confirmedTotal').textContent =
      `₹${(amount / 100).toLocaleString('en-IN')}`;
    document.getElementById('confirmedOrderStatus').textContent = status;
    document.getElementById('orderSuccessTitle').textContent = title;
    document.getElementById('orderSuccessMessage').textContent = message;
    formView.classList.add('hidden');
    successView.classList.remove('hidden');
  }

  function closeCheckout() {
    overlay.classList.remove('open');
    modal.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function openCheckout() {
    if (!CartManager.getItems().length) {
      window.showToast('Your bag is empty. Add a product first.', 'error');
      return;
    }
    form.reset();
    updateCheckoutButton();
    formView.classList.remove('hidden');
    successView.classList.add('hidden');
    document.getElementById('checkoutTotal').textContent =
      `₹${CartManager.getTotal().toLocaleString('en-IN')} (estimate)`;
    overlay.classList.add('open');
    modal.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  async function paymentRequest(endpoint, payload) {
    let response;
    try {
      response = await window.GLOW_API.request(`${apiBase}/api/payments/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (error) {
      if (error && error.name === 'CsrfTokenError') throw error;
      throw new Error('Cannot reach the payment API (network or CORS issue).');
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = typeof data.detail === 'string' ? data.detail
        : typeof data.message === 'string' ? data.message
          : '';
      if (safePaymentMessages.has(message)) throw new Error(message);
      throw new Error(`Payment request failed (HTTP ${response.status} ${response.statusText || 'error'}).`);
    }
    return data;
  }

  async function verifyAndFinish(order, payment) {
    const result = await paymentRequest('verify', {
      orderId: order.orderId,
      razorpayOrderId: payment.razorpay_order_id,
      razorpayPaymentId: payment.razorpay_payment_id,
      razorpaySignature: payment.razorpay_signature
    });

    if (result.status !== 'PAID') {
      window.showToast('Razorpay authorized the payment, but it is not captured yet. The order is not marked paid.', 'error');
      return;
    }

    showOrderSuccess({
      receipt: order.receipt,
      payment: 'Razorpay TEST - verified',
      amount: result.amountPaise,
      status: 'PAID (TEST)',
      title: 'Demo Order Confirmed!',
      message: 'Your test payment was verified by the server and the order was saved.'
    });
    CartManager.clear();
  }

  paymentMethodInputs.forEach(input => input.addEventListener('change', updateCheckoutButton));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const paymentMethod = form.querySelector('input[name="paymentMethod"]:checked')?.value;
    if (paymentMethod !== 'cod' && !window.Razorpay) {
      window.showToast('Razorpay Checkout did not load. Check your connection and refresh.', 'error');
      return;
    }

    const items = CartManager.getItems();
    if (!items.length) {
      closeCheckout();
      window.showToast('Your bag is empty.', 'error');
      return;
    }

    checkoutButton.disabled = true;
    try {
      const payload = {
        items: items.map(item => ({
          productId: item.product.id,
          quantity: item.quantity
        })),
        customerName: document.getElementById('checkoutName').value.trim(),
        phone: document.getElementById('checkoutPhone').value.trim(),
        address: document.getElementById('checkoutAddress').value.trim()
      };

      if (paymentMethod === 'cod') {
        const order = await paymentRequest('cod', payload);
        showOrderSuccess({
          receipt: order.receipt,
          payment: 'Cash on Delivery',
          amount: order.amount,
          status: 'PENDING — payment due on delivery',
          title: 'Order Placed',
          message: 'Your order is pending. Payment will be collected when it is delivered.'
        });
        CartManager.clear();
        return;
      }

      const order = await paymentRequest('create-order', payload);

      document.getElementById('checkoutTotal').textContent =
        `₹${(order.amount / 100).toLocaleString('en-IN')}`;

      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Glow Beauty',
        description: `Test order ${order.receipt}`,
        order_id: order.razorpayOrderId,
        prefill: {
          name: document.getElementById('checkoutName').value.trim(),
          contact: document.getElementById('checkoutPhone').value.trim()
        },
        method: { upi: true, card: true },
        theme: { color: '#e83a73' },
        handler: payment => verifyAndFinish(order, payment).catch(error => {
          window.showToast(error.message, 'error');
        }),
        modal: {
          ondismiss: () => window.showToast('Test checkout closed. No paid order was recorded.', 'error')
        }
      });
      checkout.on('payment.failed', response => {
        window.showToast(response.error?.description || 'Razorpay test payment failed.', 'error');
      });
      checkout.open();
    } catch (error) {
      window.showToast(error.message, 'error');
    } finally {
      checkoutButton.disabled = false;
    }
  });

  document.getElementById('closeCheckout')?.addEventListener('click', closeCheckout);
  document.getElementById('finishCheckout')?.addEventListener('click', closeCheckout);
  overlay.addEventListener('click', closeCheckout);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('open')) closeCheckout();
  });
  window.PaymentDemo = { open: openCheckout, close: closeCheckout };
})();
