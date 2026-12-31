// ==========================================================================
// EMPIRIOR WATCHES — STOREFRONT FILTERING, SEARCH, SORT & QUICK VIEW
// ==========================================================================

const StoreFilters = {
  search: "",
  categories: new Set(),
  movements: new Set(),
  maxPrice: 15000,
  inStockOnly: false,
  sort: "featured"
};

function getStockBadge(stock) {
  if (stock === "In Stock") return `<span class="badge badge-in-stock">● In Stock</span>`;
  if (stock === "Limited") return `<span class="badge badge-limited">● Limited</span>`;
  return `<span class="badge badge-out">● Out of Stock</span>`;
}

function renderProductCard(product) {
  const discount = getDiscountPercent(product.price, product.mrp);
  const isWished = AppState.isWishlisted(product.id);

  return `
  <article class="product-card reveal revealed">
    <div class="product-media">
      <div class="product-badges">
        ${getStockBadge(product.stock)}
        ${product.bestseller ? `<span class="badge badge-gold">Bestseller</span>` : ""}
      </div>
      <div class="product-actions-overlay">
        <button class="btn-icon ${isWished ? "active" : ""}" onclick="handleWishlistToggle('${product.id}', this)" title="Save to Wishlist" aria-label="Toggle wishlist">
          <svg class="icon icon-sm" viewBox="0 0 24 24" ${isWished ? 'fill="currentColor"' : ''}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <button class="btn-icon" onclick="openQuickView('${product.id}')" title="Quick View" aria-label="Quick view">
          <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
        </button>
      </div>
      <a href="product.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src=FALLBACK_WATCH_SVG" />
      </a>
      <div class="product-quick-bar">
        <button class="btn btn-primary" style="flex:1; padding:10px 12px;" onclick="AppState.addToCart('${product.id}'); openCartDrawer();" ${product.stock === "Out of Stock" ? "disabled" : ""}>
          ${product.stock === "Out of Stock" ? "Restocking" : "Add to Vault"}
        </button>
      </div>
    </div>
    <div class="product-body">
      <div class="price-row">
        <span class="price-current">${formatINR(product.price)}</span>
        <span class="price-discount">-${discount}%</span>
        <span class="price-mrp">${formatINR(product.mrp)}</span>
      </div>
      <div class="product-brand-line">
        <span>${product.category} • ${product.movement}</span>
        <span>${product.sku}</span>
      </div>
      <a href="product.html?id=${product.id}" class="product-title">${product.name}</a>
      <div class="product-meta-row">
        <span class="rating-pill">★ ${product.rating} <span style="color:var(--text-muted);">(${product.reviewsCount})</span></span>
        <span>${product.deliveryEta}</span>
      </div>
    </div>
  </article>`;
}

function handleWishlistToggle(id, btn) {
  const active = AppState.toggleWishlist(id);
  btn.classList.toggle("active", active);
  const svg = btn.querySelector("svg");
  if (svg) svg.setAttribute("fill", active ? "currentColor" : "none");
}

function applyFiltersAndRender() {
  const grid = document.getElementById("catalog-grid");
  const countEl = document.getElementById("results-count");
  if (!grid) return;

  let list = WATCH_CATALOG.filter(p => {
    const q = StoreFilters.search.toLowerCase();
    const matchesSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      p.homage.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.movement.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q);
    const matchesCat = StoreFilters.categories.size === 0 || StoreFilters.categories.has(p.category);
    const matchesMov = StoreFilters.movements.size === 0 || StoreFilters.movements.has(p.movement);
    const matchesPrice = p.price <= StoreFilters.maxPrice;
    const matchesStock = !StoreFilters.inStockOnly || p.stock !== "Out of Stock";
    return matchesSearch && matchesCat && matchesMov && matchesPrice && matchesStock;
  });

  if (StoreFilters.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (StoreFilters.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (StoreFilters.sort === "rating") list.sort((a, b) => b.rating - a.rating);
  else list.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));

  if (countEl) countEl.textContent = `${list.length} Timepieces`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="glass-card" style="grid-column: 1 / -1; padding: 64px 24px; text-align:center;">
        <p style="font-family:var(--font-display); font-size:1.75rem; margin-bottom:8px;">No matching timepieces</p>
        <p style="color:var(--text-secondary); margin-bottom:24px;">Adjust your filters or clear your search query.</p>
        <button class="btn btn-glass" onclick="resetAllFilters()">Reset Filters</button>
      </div>`;
  } else {
    grid.innerHTML = list.map(renderProductCard).join("");
  }
}

function resetAllFilters() {
  StoreFilters.search = "";
  StoreFilters.categories.clear();
  StoreFilters.movements.clear();
  StoreFilters.maxPrice = 15000;
  StoreFilters.inStockOnly = false;
  document.querySelectorAll(".filter-sidebar input[type='checkbox']").forEach(cb => cb.checked = false);
  const priceRange = document.getElementById("price-range");
  if (priceRange) priceRange.value = 15000;
  const priceLabel = document.getElementById("price-range-val");
  if (priceLabel) priceLabel.textContent = formatINR(15000);
  const searchInput = document.getElementById("global-search");
  if (searchInput) searchInput.value = "";
  applyFiltersAndRender();
}

// Quick View Modal
function openQuickView(productId) {
  const product = WATCH_CATALOG.find(p => p.id === productId);
  if (!product) return;
  const modal = document.getElementById("quickview-modal");
  const body = document.getElementById("quickview-body");
  if (!modal || !body) return;

  const discount = getDiscountPercent(product.price, product.mrp);
  body.innerHTML = `
    <div class="pdp-grid" style="padding: 32px; gap: 32px;">
      <div class="pdp-gallery-main">
        <img src="${product.image}" alt="${product.name}" onerror="this.src=FALLBACK_WATCH_SVG"/>
      </div>
      <div style="display:flex; flex-direction:column; gap:16px;">
        <div style="display:flex; gap:8px; align-items:center;">
          ${getStockBadge(product.stock)}
          <span class="badge badge-gold">${product.sku}</span>
        </div>
        <h2 style="font-family:var(--font-display); font-size:2rem; line-height:1.15;">${product.name}</h2>
        <p style="font-size:0.85rem; color:var(--text-secondary);">${product.homage} • ${product.movement}</p>
        <div class="price-row">
          <span class="price-current" style="font-size:1.5rem;">${formatINR(product.price)}</span>
          <span class="price-discount">-${discount}%</span>
          <span class="price-mrp">${formatINR(product.mrp)}</span>
        </div>
        <p style="font-size:0.9rem; color:var(--text-secondary); line-height:1.6;">${product.description}</p>
        <div style="border-top:1px solid var(--border-subtle); padding-top:12px; display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:0.8rem;">
          <div><span style="color:var(--text-muted);">Case:</span> ${product.specs["Case Diameter"]}</div>
          <div><span style="color:var(--text-muted);">Crystal:</span> Sapphire</div>
          <div><span style="color:var(--text-muted);">Rating:</span> ★ ${product.rating}</div>
          <div><span style="color:var(--text-muted);">Delivery:</span> ${product.deliveryEta}</div>
        </div>
        <div style="display:flex; gap:12px; margin-top:8px;">
          <button class="btn btn-primary" style="flex:1;" onclick="AppState.addToCart('${product.id}'); closeQuickView(); openCartDrawer();" ${product.stock === "Out of Stock" ? "disabled" : ""}>Add to Vault</button>
          <a href="product.html?id=${product.id}" class="btn btn-glass">Full Specs</a>
        </div>
      </div>
    </div>`;
  modal.classList.add("open");
}

function closeQuickView() {
  document.getElementById("quickview-modal")?.classList.remove("open");
}

// Wire listeners on Storefront page
document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("catalog-grid")) return;

  applyFiltersAndRender();

  document.getElementById("global-search")?.addEventListener("input", e => {
    StoreFilters.search = e.target.value;
    applyFiltersAndRender();
  });

  document.querySelectorAll("[data-filter-category]").forEach(cb => {
    cb.addEventListener("change", e => {
      if (e.target.checked) StoreFilters.categories.add(e.target.value);
      else StoreFilters.categories.delete(e.target.value);
      applyFiltersAndRender();
    });
  });

  document.querySelectorAll("[data-filter-movement]").forEach(cb => {
    cb.addEventListener("change", e => {
      if (e.target.checked) StoreFilters.movements.add(e.target.value);
      else StoreFilters.movements.delete(e.target.value);
      applyFiltersAndRender();
    });
  });

  document.getElementById("filter-instock")?.addEventListener("change", e => {
    StoreFilters.inStockOnly = e.target.checked;
    applyFiltersAndRender();
  });

  document.getElementById("price-range")?.addEventListener("input", e => {
    StoreFilters.maxPrice = Number(e.target.value);
    const lbl = document.getElementById("price-range-val");
    if (lbl) lbl.textContent = formatINR(StoreFilters.maxPrice);
    applyFiltersAndRender();
  });

  document.getElementById("sort-select")?.addEventListener("change", e => {
    StoreFilters.sort = e.target.value;
    applyFiltersAndRender();
  });

  document.getElementById("quickview-modal")?.addEventListener("click", e => {
    if (e.target.id === "quickview-modal") closeQuickView();
  });
});
