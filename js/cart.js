/**
 * Glow Beauty Store - Shopping Cart Manager
 * Handles cart storage in localStorage, item quantity adjustments,
 * subtotal computations, and reactive UI updates for the cart drawer.
 */

const CART_STORAGE_KEY = 'glow_beauty_cart';
const WISHLIST_STORAGE_KEY = 'glow_beauty_wishlist';
const API_BASE_URL = typeof window.GLOW_AUTH_API_BASE_URL === 'string'
  ? window.GLOW_AUTH_API_BASE_URL
  : 'http://localhost:8081';
const SHOPPING_API_URL = `${API_BASE_URL}/api/account/shopping-data`;
let activeAccountId = null;
let accountSyncTimer = null;
let accountSyncQueue = Promise.resolve();
let accountLoadGeneration = 0;

function storageKey(baseKey, accountId = activeAccountId) {
  return accountId ? `${baseKey}_user_${accountId}` : baseKey;
}

function readStoredItems(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error(`Error reading ${key} from localStorage`, error);
    return [];
  }
}

function writeStoredItems(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage`, error);
  }
}

function availableProductIds(ids) {
  return [...new Set(Array.isArray(ids) ? ids : [])]
    .filter(id => productsData.some(product => product.id === id));
}

function normalizeCart(items) {
  const normalized = new Map();
  (Array.isArray(items) ? items : []).forEach(item => {
    const productId = item.productId || (item.product && item.product.id);
    const product = productsData.find(candidate => candidate.id === productId);
    const quantity = Number(item.quantity);
    if (!product || !Number.isInteger(quantity) || quantity <= 0 || Number(product.stock) <= 0) return;
    const maxQuantity = Number(product.stock);
    const currentQuantity = normalized.has(productId) ? normalized.get(productId).quantity : 0;
    normalized.set(productId, {
      product,
      quantity: Math.min(currentQuantity + quantity, maxQuantity)
    });
  });
  return [...normalized.values()];
}

function mergeCarts(first, second) {
  return normalizeCart([...first, ...second]);
}

function currentShoppingData() {
  return {
    cartItems: CartManager.getItems().map(item => ({
      productId: item.product.id,
      quantity: item.quantity
    })),
    wishlistProductIds: WishlistManager.getIds()
  };
}

function queueAccountSave() {
  if (!activeAccountId) return;
  try {
    localStorage.setItem(`glow_beauty_shopping_dirty_${activeAccountId}`, 'true');
  } catch (error) {
    console.error('Could not mark account shopping data as pending', error);
  }
  clearTimeout(accountSyncTimer);
  accountSyncTimer = setTimeout(() => {
    persistAccountData().catch(() => {});
  }, 250);
}

function persistAccountData() {
  const accountId = activeAccountId;
  if (!accountId) return Promise.resolve();
  const payload = currentShoppingData();
  const request = accountSyncQueue.catch(() => {}).then(async () => {
    if (activeAccountId !== accountId) return;
    const response = await window.GLOW_API.request(SHOPPING_API_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.detail || data.message || 'Could not save your cart and wishlist.');
    }
    if (activeAccountId === accountId) {
      localStorage.removeItem(`glow_beauty_shopping_dirty_${accountId}`);
    }
  });
  accountSyncQueue = request.catch(error => {
    console.error('Could not sync account shopping data', error);
    if (activeAccountId === accountId && window.showToast) {
      window.showToast('Your changes are on this device but could not be saved to your account.', 'error');
    }
    throw error;
  });
  return accountSyncQueue;
}

function mergeWishlist(first, second) {
  return availableProductIds([...first, ...second]);
}

const CartManager = {
  // Retrieve cart items from localStorage
  getItems() {
    return normalizeCart(readStoredItems(storageKey(CART_STORAGE_KEY)));
  },

  // Save cart items to localStorage
  saveItems(items) {
    writeStoredItems(storageKey(CART_STORAGE_KEY), normalizeCart(items));
    queueAccountSave();
  },

  async setAccount(account) {
    const generation = ++accountLoadGeneration;
    const nextAccountId = account && account.id != null ? String(account.id) : null;
    if (nextAccountId === activeAccountId && nextAccountId !== null) return;

    clearTimeout(accountSyncTimer);
    if (activeAccountId) {
      await persistAccountData().catch(() => {});
      if (generation !== accountLoadGeneration) return;
    }

    if (!nextAccountId) {
      activeAccountId = null;
      this.updateUI();
      WishlistManager.updateUI();
      return;
    }

    const previousAccountId = activeAccountId;
    activeAccountId = null;
    this.updateUI();
    WishlistManager.updateUI();

    try {
      const response = await window.GLOW_API.request(SHOPPING_API_URL);
      if (!response.ok) throw new Error('Could not load your account cart and wishlist.');
      const serverData = await response.json();
      if (generation !== accountLoadGeneration) return;
      const guestCart = previousAccountId ? [] : readStoredItems(storageKey(CART_STORAGE_KEY, null));
      const guestWishlist = previousAccountId ? [] : readStoredItems(storageKey(WISHLIST_STORAGE_KEY, null));
      const cachedCart = readStoredItems(storageKey(CART_STORAGE_KEY, nextAccountId));
      const cachedWishlist = readStoredItems(storageKey(WISHLIST_STORAGE_KEY, nextAccountId));
      const wasDirty = localStorage.getItem(`glow_beauty_shopping_dirty_${nextAccountId}`) === 'true';
      const cart = wasDirty
        ? mergeCarts(normalizeCart(cachedCart), normalizeCart(guestCart))
        : mergeCarts(normalizeCart(serverData.cartItems), normalizeCart(guestCart));
      const wishlist = wasDirty
        ? mergeWishlist(cachedWishlist, guestWishlist)
        : mergeWishlist(serverData.wishlistProductIds || [], guestWishlist);
      activeAccountId = nextAccountId;
      writeStoredItems(storageKey(CART_STORAGE_KEY), cart);
      writeStoredItems(storageKey(WISHLIST_STORAGE_KEY), wishlist);
      localStorage.removeItem(storageKey(CART_STORAGE_KEY, null));
      localStorage.removeItem(storageKey(WISHLIST_STORAGE_KEY, null));
      this.updateUI();
      WishlistManager.updateUI();
      if (wasDirty || guestCart.length || guestWishlist.length) queueAccountSave();
    } catch (error) {
      if (generation !== accountLoadGeneration) return;
      const guestCart = previousAccountId ? [] : readStoredItems(storageKey(CART_STORAGE_KEY, null));
      const guestWishlist = previousAccountId ? [] : readStoredItems(storageKey(WISHLIST_STORAGE_KEY, null));
      const cachedCart = readStoredItems(storageKey(CART_STORAGE_KEY, nextAccountId));
      const cachedWishlist = readStoredItems(storageKey(WISHLIST_STORAGE_KEY, nextAccountId));
      const wasDirty = localStorage.getItem(`glow_beauty_shopping_dirty_${nextAccountId}`) === 'true';
      activeAccountId = nextAccountId;
      const fallbackCart = mergeCarts(cachedCart, guestCart);
      const fallbackWishlist = mergeWishlist(cachedWishlist, guestWishlist);
      writeStoredItems(storageKey(CART_STORAGE_KEY), fallbackCart);
      writeStoredItems(storageKey(WISHLIST_STORAGE_KEY), fallbackWishlist);
      localStorage.removeItem(storageKey(CART_STORAGE_KEY, null));
      localStorage.removeItem(storageKey(WISHLIST_STORAGE_KEY, null));
      if (fallbackCart.length || fallbackWishlist.length || wasDirty) {
        localStorage.setItem(`glow_beauty_shopping_dirty_${nextAccountId}`, 'true');
      }
      this.updateUI();
      WishlistManager.updateUI();
      if (window.showToast) {
        window.showToast('Could not load saved cart and wishlist. Current changes remain on this device.', 'error');
      }
      console.error('Could not load account shopping data', error);
    }
  },

  async flushAccountData() {
    clearTimeout(accountSyncTimer);
    return persistAccountData();
  },

  // Add item to cart
  addItem(productId, quantity = 1) {
    const product = productsData.find(p => p.id === productId);
    if (!product) {
      console.error('Product not found with id:', productId);
      return;
    }
    if (Number(product.stock) <= 0) {
      if (window.showToast) window.showToast('This product is currently out of stock.', 'error');
      return;
    }

    const items = this.getItems();
    const existingIndex = items.findIndex(item => item.product.id === productId);

    if (existingIndex > -1) {
      const nextQuantity = items[existingIndex].quantity + quantity;
      items[existingIndex].quantity = Math.min(nextQuantity, Number(product.stock));
    } else {
      items.push({
        product: product,
        quantity: Math.min(quantity, Number(product.stock))
      });
    }

    this.saveItems(items);
    this.updateUI();

    if (window.showToast) {
      window.showToast(`✨ Added "${product.name.slice(0, 24)}..." to your bag!`);
    }
  },

  // Update quantity (+1 or -1)
  updateQuantity(productId, delta) {
    const items = this.getItems();
    const itemIndex = items.findIndex(item => item.product.id === productId);

    if (itemIndex > -1) {
      const product = productsData.find(p => p.id === productId);
      const stockLimit = product ? Number(product.stock) : Infinity;
      items[itemIndex].quantity = delta > 0
        ? Math.min(items[itemIndex].quantity + delta, stockLimit)
        : items[itemIndex].quantity + delta;
      if (items[itemIndex].quantity <= 0) {
        items.splice(itemIndex, 1);
        if (window.showToast) {
          window.showToast('Item removed from your bag.');
        }
      }
      this.saveItems(items);
      this.updateUI();
    }
  },

  // Remove single item completely
  removeItem(productId) {
    let items = this.getItems();
    items = items.filter(item => item.product.id !== productId);
    this.saveItems(items);
    this.updateUI();
    if (window.showToast) {
      window.showToast('Item removed from cart.');
    }
  },

  // Clear all items
  clear() {
    this.saveItems([]);
    this.updateUI();
  },

  // Total items count
  getCount() {
    const items = this.getItems();
    return items.reduce((acc, curr) => acc + curr.quantity, 0);
  },

  // Total price sum
  getTotal() {
    const items = this.getItems();
    return items.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
  },

  // Total original price (for showing savings)
  getOriginalTotal() {
    const items = this.getItems();
    return items.reduce((acc, curr) => acc + ((curr.product.originalPrice || curr.product.price) * curr.quantity), 0);
  },

  // Update badges and drawer content
  updateUI() {
    const items = this.getItems();
    const totalCount = this.getCount();
    const totalPrice = this.getTotal();
    const originalPrice = this.getOriginalTotal();
    const totalSavings = originalPrice - totalPrice;

    // Update count badges across header
    const cartCountBadges = document.querySelectorAll('.cart-badge');
    cartCountBadges.forEach(badge => {
      badge.textContent = totalCount;
      if (totalCount > 0) {
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    });

    // Update cart drawer elements
    const cartItemsContainer = document.getElementById('cartDrawerItems');
    const cartFooter = document.getElementById('cartDrawerFooter');
    const cartEmpty = document.getElementById('cartEmptyState');
    const cartSubtotalEl = document.getElementById('cartSubtotalAmount');
    const cartGrandTotalEl = document.getElementById('cartGrandTotalAmount');
    const cartSavingsEl = document.getElementById('cartSavingsAmount');
    const cartCountTitleEl = document.getElementById('cartDrawerCount');

    if (cartCountTitleEl) {
      cartCountTitleEl.textContent = `(${totalCount} items)`;
    }

    if (!cartItemsContainer) return;

    if (items.length === 0) {
      cartItemsContainer.innerHTML = '';
      if (cartEmpty) cartEmpty.style.display = 'flex';
      if (cartFooter) cartFooter.style.display = 'none';
      return;
    }

    if (cartEmpty) cartEmpty.style.display = 'none';
    if (cartFooter) cartFooter.style.display = 'block';

    // Render cart items
    cartItemsContainer.innerHTML = items.map(item => `
      <div class="cart-item" data-id="${item.product.id}">
        <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img" />
        <div class="cart-item-info">
          <span class="cart-item-brand">${item.product.brand}</span>
          <h4 class="cart-item-name">${item.product.name}</h4>
          <div class="cart-item-price-row">
            <span class="cart-item-price">₹${item.product.price.toLocaleString('en-IN')}</span>
            ${item.product.originalPrice ? `<span class="cart-item-original">₹${item.product.originalPrice.toLocaleString('en-IN')}</span>` : ''}
          </div>
          <div class="cart-item-actions">
            <div class="quantity-controller">
              <button type="button" class="qty-btn minus-btn" onclick="CartManager.updateQuantity('${item.product.id}', -1)" aria-label="Decrease quantity">−</button>
              <span class="qty-display">${item.quantity}</span>
              <button type="button" class="qty-btn plus-btn" onclick="CartManager.updateQuantity('${item.product.id}', 1)" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-btn" onclick="CartManager.removeItem('${item.product.id}')" aria-label="Remove item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
              Remove
            </button>
          </div>
        </div>
      </div>
    `).join('');

    if (cartSubtotalEl) {
      cartSubtotalEl.textContent = `₹${totalPrice.toLocaleString('en-IN')}`;
    }

    if (cartGrandTotalEl) {
      cartGrandTotalEl.textContent = `₹${totalPrice.toLocaleString('en-IN')}`;
    }

    if (cartSavingsEl) {
      cartSavingsEl.textContent = totalSavings > 0 ? `You save ₹${totalSavings.toLocaleString('en-IN')}` : '';
    }
  }
};

const WishlistManager = {
  getIds() {
    return availableProductIds(readStoredItems(storageKey(WISHLIST_STORAGE_KEY)));
  },

  has(productId) {
    return this.getIds().includes(productId);
  },

  toggle(productId) {
    const ids = this.getIds();
    const nextIds = ids.includes(productId)
      ? ids.filter(id => id !== productId)
      : [...ids, productId];
    writeStoredItems(storageKey(WISHLIST_STORAGE_KEY), nextIds);
    queueAccountSave();
    this.updateUI();
    return nextIds.includes(productId);
  },

  remove(productId) {
    writeStoredItems(
      storageKey(WISHLIST_STORAGE_KEY),
      this.getIds().filter(id => id !== productId)
    );
    queueAccountSave();
    this.updateUI();
  },

  updateUI() {
    const ids = this.getIds();
    document.querySelectorAll('.wishlist-badge').forEach(badge => {
      badge.textContent = ids.length;
      badge.classList.toggle('hidden', ids.length === 0);
    });
    document.querySelectorAll('.wishlist-btn[data-product-id]').forEach(button => {
      const active = ids.includes(button.dataset.productId);
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
      button.setAttribute('aria-label', `${active ? 'Remove from' : 'Add to'} wishlist`);
      button.querySelector('svg')?.setAttribute('fill', active ? '#e83a73' : 'none');
    });

    const list = document.getElementById('wishlistDrawerItems');
    const empty = document.getElementById('wishlistEmptyState');
    const count = document.getElementById('wishlistDrawerCount');
    if (count) count.textContent = `(${ids.length} items)`;
    if (!list) return;
    const products = ids
      .map(id => productsData.find(product => product.id === id))
      .filter(Boolean);
    list.innerHTML = products.map(product => `
      <div class="cart-item wishlist-item" data-id="${product.id}">
        <img src="${product.image}" alt="${product.name}" class="cart-item-img" />
        <div class="cart-item-info">
          <span class="cart-item-brand">${product.brand}</span>
          <h4 class="cart-item-name">${product.name}</h4>
          <span class="cart-item-price">₹${Number(product.price).toLocaleString('en-IN')}</span>
          <div class="wishlist-item-actions">
            <button type="button" class="btn-primary" data-wishlist-add="${product.id}">Add to Bag</button>
            <button type="button" class="remove-btn" data-wishlist-remove="${product.id}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
    if (empty) empty.style.display = products.length ? 'none' : 'flex';
  }
};

// Expose globally
window.CartManager = CartManager;
window.WishlistManager = WishlistManager;
