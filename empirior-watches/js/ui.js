// ==========================================================================
// EMPIRIOR WATCHES — AMBIENT LIGHT, LIVE SVG WATCH, TOASTS & HAIRLINE REVEAL
// ==========================================================================

window.showToast = function(message) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span style="color:var(--accent-gold);">●</span> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.35s ease";
    setTimeout(() => toast.remove(), 350);
  }, 2800);
};

// Build reusable minimalist SVG skeleton watch movement synced to local time
function createLiveWatchSVG(size = 340, uid = "hero") {
  return `
  <svg viewBox="0 0 320 320" width="${size}" height="${size}" class="live-watch-svg" aria-label="Live skeleton mechanical watch movement">
    <defs>
      <radialGradient id="dialGrad-${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#262321" />
        <stop offset="100%" stop-color="#151312" />
      </radialGradient>
      <linearGradient id="goldGrad-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#DFC9AA" />
        <stop offset="100%" stop-color="#9E8768" />
      </linearGradient>
    </defs>

    <!-- Outer Bezel -->
    <circle cx="160" cy="160" r="146" fill="none" stroke="rgba(200,176,143,0.22)" stroke-width="1"/>
    <circle cx="160" cy="160" r="136" fill="url(#dialGrad-${uid})" stroke="url(#goldGrad-${uid})" stroke-width="1.5"/>
    <circle cx="160" cy="160" r="122" fill="none" stroke="rgba(234,228,220,0.08)" stroke-width="1" stroke-dasharray="2 6"/>

    <!-- Rotating Balance Wheel / Open Heart -->
    <g id="balance-wheel-${uid}" transform-origin="160 218">
      <circle cx="160" cy="218" r="24" fill="none" stroke="rgba(200,176,143,0.45)" stroke-width="1.2"/>
      <circle cx="160" cy="218" r="18" fill="none" stroke="rgba(200,176,143,0.25)" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="136" y1="218" x2="184" y2="218" stroke="rgba(200,176,143,0.5)" stroke-width="1"/>
      <line x1="160" y1="194" x2="160" y2="242" stroke="rgba(200,176,143,0.5)" stroke-width="1"/>
      <circle cx="160" cy="218" r="3" fill="#C8B08F"/>
    </g>

    <!-- Subtle Skeleton Bridges -->
    <path d="M 85 110 Q 160 140 235 110" fill="none" stroke="rgba(200,176,143,0.16)" stroke-width="1.2"/>
    <path d="M 96 225 Q 160 165 224 225" fill="none" stroke="rgba(200,176,143,0.16)" stroke-width="1.2"/>
    <circle cx="160" cy="108" r="14" fill="none" stroke="rgba(234,228,220,0.1)" stroke-width="1"/>

    <!-- Hour Indices -->
    <g stroke="#C8B08F" stroke-width="1.5" stroke-linecap="round">
      <line x1="160" y1="34" x2="160" y2="48" stroke-width="2.5"/>
      <line x1="286" y1="160" x2="272" y2="160"/>
      <line x1="160" y1="286" x2="160" y2="272"/>
      <line x1="34" y1="160" x2="48" y2="160"/>
    </g>
    <g stroke="rgba(234,228,220,0.35)" stroke-width="1">
      <line x1="223" y1="50" x2="217" y2="61"/>
      <line x1="270" y1="97" x2="259" y2="103"/>
      <line x1="270" y1="223" x2="259" y2="217"/>
      <line x1="223" y1="270" x2="217" y2="259"/>
      <line x1="97" y1="270" x2="103" y2="259"/>
      <line x1="50" y1="223" x2="61" y2="217"/>
      <line x1="50" y1="97" x2="61" y2="103"/>
      <line x1="97" y1="50" x2="103" y2="61"/>
    </g>

    <!-- Brand Mark -->
    <text x="160" y="92" text-anchor="middle" fill="#EAE4DC" font-family="Cormorant Garamond, serif" font-size="13" letter-spacing="4" opacity="0.88">EMPIRIOR</text>
    <text x="160" y="106" text-anchor="middle" fill="#C8B08F" font-family="JetBrains Mono, monospace" font-size="6.5" letter-spacing="2" opacity="0.7">AUTOMATIC</text>

    <!-- Hands (Updated via JS) -->
    <line id="hour-hand-${uid}" x1="160" y1="160" x2="160" y2="96" stroke="#EAE4DC" stroke-width="3.2" stroke-linecap="round"/>
    <line id="min-hand-${uid}" x1="160" y1="160" x2="160" y2="64" stroke="#EAE4DC" stroke-width="2" stroke-linecap="round"/>
    <g id="sec-hand-${uid}">
      <line x1="160" y1="184" x2="160" y2="50" stroke="#C8B08F" stroke-width="1" stroke-linecap="round"/>
      <circle cx="160" cy="184" r="2.5" fill="#C8B08F"/>
    </g>
    <circle cx="160" cy="160" r="5" fill="#1C1A19" stroke="#C8B08F" stroke-width="1.5"/>
  </svg>`;
}

function startLiveWatchClocks() {
  const clocks = document.querySelectorAll("[data-live-watch]");
  clocks.forEach(el => {
    const uid = el.getAttribute("data-live-watch");
    const size = parseInt(el.getAttribute("data-size") || "340", 10);
    el.innerHTML = createLiveWatchSVG(size, uid);
  });

  const caption = document.getElementById("live-time-caption");
  let balanceAngle = 0;

  function tick() {
    const now = new Date();
    const ms = now.getMilliseconds();
    const s = now.getSeconds() + ms / 1000;
    const m = now.getMinutes() + s / 60;
    const h = (now.getHours() % 12) + m / 60;

    const secDeg = s * 6;
    const minDeg = m * 6;
    const hourDeg = h * 30;
    balanceAngle = Math.sin(now.getTime() / 160) * 55;

    clocks.forEach(el => {
      const uid = el.getAttribute("data-live-watch");
      const hh = document.getElementById(`hour-hand-${uid}`);
      const mh = document.getElementById(`min-hand-${uid}`);
      const sh = document.getElementById(`sec-hand-${uid}`);
      const bw = document.getElementById(`balance-wheel-${uid}`);
      if (hh) hh.setAttribute("transform", `rotate(${hourDeg} 160 160)`);
      if (mh) mh.setAttribute("transform", `rotate(${minDeg} 160 160)`);
      if (sh) sh.setAttribute("transform", `rotate(${secDeg} 160 160)`);
      if (bw) bw.setAttribute("transform", `rotate(${balanceAngle} 160 218)`);
    });

    if (caption) {
      caption.textContent = now.toLocaleTimeString("en-IN", { hour12: false }) + " IST • CALIBRATED";
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// Ambient Light Cursor Tracker
function initAmbientLight() {
  const orb1 = document.querySelector(".ambient-orb-1");
  const orb2 = document.querySelector(".ambient-orb-2");
  const watchStage = document.querySelector(".watch-stage-ring");

  window.addEventListener("mousemove", e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 40;
    const y = (e.clientY / window.innerHeight - 0.5) * 40;
    if (orb1) orb1.style.transform = `translate(${x * 1.4}px, ${y * 1.4}px)`;
    if (orb2) orb2.style.transform = `translate(${-x}px, ${-y}px)`;
    if (watchStage) {
      watchStage.style.transform = `perspective(900px) rotateY(${x * 0.18}deg) rotateX(${-y * 0.18}deg)`;
    }
  });
}

// Scroll Reveal & Hairline Draw Observer
function initScrollReveals() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal, .hairline-x").forEach(el => observer.observe(el));
}

// Cart Drawer UI Controller
function renderCartDrawer() {
  const body = document.getElementById("cart-drawer-body");
  const subtotalEl = document.getElementById("cart-subtotal");
  const savingsEl = document.getElementById("cart-savings");
  const countBadges = document.querySelectorAll("[data-cart-count]");
  const wishBadges = document.querySelectorAll("[data-wishlist-count]");

  const summary = AppState.getCartSummary();
  const state = AppState.get();

  countBadges.forEach(b => {
    b.textContent = summary.itemCount;
    b.style.display = summary.itemCount > 0 ? "flex" : "none";
  });
  wishBadges.forEach(b => {
    b.textContent = state.wishlist.length;
    b.style.display = state.wishlist.length > 0 ? "flex" : "none";
  });

  if (!body) return;

  if (summary.items.length === 0) {
    body.innerHTML = `
      <div style="text-align:center; padding: 64px 16px; color: var(--text-secondary);">
        <p style="font-family: var(--font-display); font-size: 1.5rem; color: var(--text-primary); margin-bottom: 8px;">Your vault is empty</p>
        <p style="font-size: 0.85rem;">Explore our curated horological silhouettes.</p>
      </div>`;
  } else {
    body.innerHTML = summary.items.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src=FALLBACK_WATCH_SVG" />
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div style="display:flex; justify-content:space-between; gap:8px;">
            <a href="product.html?id=${item.id}" style="font-family:var(--font-display); font-size:1.1rem; text-decoration:none; color:var(--text-primary);">${item.name}</a>
            <button onclick="AppState.removeFromCart('${item.id}')" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:0.85rem;" title="Remove">✕</button>
          </div>
          <div class="price-row">
            <span class="price-current" style="font-size:0.95rem;">${formatINR(item.price)}</span>
            <span class="price-mrp" style="font-size:0.75rem;">${formatINR(item.mrp)}</span>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; margin-top:4px;">
            <div class="qty-control">
              <button onclick="AppState.updateCartQty('${item.id}', -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="AppState.updateCartQty('${item.id}', 1)">+</button>
            </div>
            <span style="font-family:var(--font-mono); font-size:0.82rem; color:var(--text-secondary);">${formatINR(item.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `).join("");
  }

  if (subtotalEl) subtotalEl.textContent = formatINR(summary.total);
  if (savingsEl) savingsEl.textContent = summary.totalSavings > 0 ? `You save ${formatINR(summary.totalSavings)}` : "Free Insured Shipping";
}

function openCartDrawer() {
  document.getElementById("drawer-backdrop")?.classList.add("open");
  document.getElementById("cart-drawer")?.classList.add("open");
}

function closeCartDrawer() {
  document.getElementById("drawer-backdrop")?.classList.remove("open");
  document.getElementById("cart-drawer")?.classList.remove("open");
}

// Initialize global UI on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  startLiveWatchClocks();
  initAmbientLight();
  initScrollReveals();
  renderCartDrawer();
  window.addEventListener("empirior:state-change", renderCartDrawer);

  // Dismiss Loader
  setTimeout(() => {
    document.getElementById("page-loader")?.classList.add("hidden");
  }, 650);

  // Wire drawer close
  document.getElementById("drawer-backdrop")?.addEventListener("click", closeCartDrawer);
  document.getElementById("close-cart-btn")?.addEventListener("click", closeCartDrawer);
  document.querySelectorAll("[data-open-cart]").forEach(btn => {
    btn.addEventListener("click", openCartDrawer);
  });
});
