// ==========================================================================
// EMPIRIOR WATCHES — PERSISTENT LOCALSTORAGE STATE
// Cart, Wishlist, Recently Viewed & Promo Code
// ==========================================================================

const STORAGE_KEY = "empirior_watches_state_v1";

const DEFAULT_STATE = {
  cart: [], // [{ id, qty }]
  wishlist: [], // [id, ...]
  recentlyViewed: [], // [id, ...]
  promoCode: null // e.g. "EMPIRIOR10"
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch (e) {
    return { ...DEFAULT_STATE };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent("empirior:state-change", { detail: state }));
}

const AppState = {
  get() {
    return loadState();
  },

  addToCart(productId, qty = 1) {
    const product = WATCH_CATALOG.find(p => p.id === productId);
    if (!product || product.stock === "Out of Stock") {
      if (window.showToast) window.showToast("This timepiece is currently out of stock.");
      return false;
    }
    const state = loadState();
    const existing = state.cart.find(item => item.id === productId);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 10);
    } else {
      state.cart.push({ id: productId, qty });
    }
    saveState(state);
    if (window.showToast) window.showToast(`Added "${product.name}" to your vault.`);
    return true;
  },

  updateCartQty(productId, delta) {
    const state = loadState();
    const item = state.cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter(i => i.id !== productId);
    }
    saveState(state);
  },

  removeFromCart(productId) {
    const state = loadState();
    state.cart = state.cart.filter(i => i.id !== productId);
    saveState(state);
  },

  clearCart() {
    const state = loadState();
    state.cart = [];
    state.promoCode = null;
    saveState(state);
  },

  toggleWishlist(productId) {
    const state = loadState();
    const idx = state.wishlist.indexOf(productId);
    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      if (window.showToast) window.showToast("Removed from wishlist.");
    } else {
      state.wishlist.push(productId);
      if (window.showToast) window.showToast("Saved to your wishlist.");
    }
    saveState(state);
    return idx === -1;
  },

  isWishlisted(productId) {
    return loadState().wishlist.includes(productId);
  },

  addRecentlyViewed(productId) {
    const state = loadState();
    state.recentlyViewed = [productId, ...state.recentlyViewed.filter(id => id !== productId)].slice(0, 6);
    saveState(state);
  },

  applyPromo(code) {
    const normalized = (code || "").trim().toUpperCase();
    const state = loadState();
    if (normalized === "EMPIRIOR10" || normalized === "FIRST10") {
      state.promoCode = normalized;
      saveState(state);
      return { valid: true, discountRate: 0.10, message: "10% privilege discount applied." };
    }
    if (normalized === "VIP500") {
      state.promoCode = normalized;
      saveState(state);
      return { valid: true, flatDiscount: 500, message: "₹500 VIP credit applied." };
    }
    return { valid: false, message: "Invalid code. Try EMPIRIOR10 or VIP500." };
  },

  getCartSummary() {
    const state = loadState();
    let subtotal = 0;
    let totalMrp = 0;
    let itemCount = 0;

    const items = state.cart.map(entry => {
      const product = WATCH_CATALOG.find(p => p.id === entry.id);
      if (!product) return null;
      subtotal += product.price * entry.qty;
      totalMrp += product.mrp * entry.qty;
      itemCount += entry.qty;
      return { ...product, qty: entry.qty };
    }).filter(Boolean);

    let promoDiscount = 0;
    if (state.promoCode === "EMPIRIOR10" || state.promoCode === "FIRST10") {
      promoDiscount = Math.round(subtotal * 0.10);
    } else if (state.promoCode === "VIP500" && subtotal >= 2000) {
      promoDiscount = 500;
    }

    const total = Math.max(0, subtotal - promoDiscount);
    const totalSavings = (totalMrp - subtotal) + promoDiscount;

    return { items, itemCount, subtotal, totalMrp, promoCode: state.promoCode, promoDiscount, total, totalSavings };
  }
};
