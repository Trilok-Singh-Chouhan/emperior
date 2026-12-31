// ==========================================================================
// EMPIRIOR WATCHES — MULTI-STEP CHECKOUT & MOCK PAYMENT GATEWAY
// ==========================================================================

let selectedShippingFee = 0;

function renderCheckoutSummary() {
  const container = document.getElementById("checkout-items-list");
  const subtotalEl = document.getElementById("co-subtotal");
  const promoRow = document.getElementById("co-promo-row");
  const promoVal = document.getElementById("co-promo-val");
  const shippingEl = document.getElementById("co-shipping");
  const totalEl = document.getElementById("co-total");
  const placeBtn = document.getElementById("place-order-btn");

  const summary = AppState.getCartSummary();

  if (summary.items.length === 0) {
    container.innerHTML = `<p style="color:var(--text-secondary); font-size:0.9rem;">Your vault is empty. <a href="index.html" style="color:var(--accent-gold);">Return to storefront</a>.</p>`;
    if (placeBtn) placeBtn.disabled = true;
  } else {
    container.innerHTML = summary.items.map(item => `
      <div style="display:flex; gap:12px; padding-bottom:12px; border-bottom:1px solid var(--border-subtle); align-items:center;">
        <img src="${item.image}" alt="${item.name}" style="width:56px;height:68px;object-fit:cover;border-radius:4px;border:1px solid var(--border-glass);" onerror="this.src=FALLBACK_WATCH_SVG"/>
        <div style="flex:1;">
          <div style="font-family:var(--font-display); font-size:1.05rem;">${item.name}</div>
          <div style="font-size:0.75rem; color:var(--text-secondary);">Qty: ${item.qty} • ${item.deliveryEta}</div>
        </div>
        <div style="font-family:var(--font-mono); font-size:0.9rem; font-variant-numeric:tabular-nums;">${formatINR(item.price * item.qty)}</div>
      </div>
    `).join("");
    if (placeBtn) placeBtn.disabled = false;
  }

  if (subtotalEl) subtotalEl.textContent = formatINR(summary.subtotal);
  if (promoRow && promoVal) {
    if (summary.promoDiscount > 0) {
      promoRow.style.display = "flex";
      promoVal.textContent = `-${formatINR(summary.promoDiscount)}`;
    } else {
      promoRow.style.display = "none";
    }
  }
  if (shippingEl) shippingEl.textContent = selectedShippingFee === 0 ? "FREE" : formatINR(selectedShippingFee);
  if (totalEl) totalEl.textContent = formatINR(summary.total + selectedShippingFee);
}

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("checkout-form")) return;

  renderCheckoutSummary();
  window.addEventListener("empirior:state-change", renderCheckoutSummary);

  // Promo code apply
  document.getElementById("apply-promo-btn")?.addEventListener("click", () => {
    const input = document.getElementById("promo-input");
    const msg = document.getElementById("promo-message");
    const res = AppState.applyPromo(input.value);
    msg.textContent = res.message;
    msg.style.color = res.valid ? "var(--status-in-stock)" : "var(--status-out)";
    renderCheckoutSummary();
  });

  // Shipping & Payment highlights
  document.querySelectorAll("input[name='shipping']").forEach(radio => {
    radio.addEventListener("change", e => {
      selectedShippingFee = Number(e.target.dataset.fee || 0);
      document.querySelectorAll(".shipping-option").forEach(el => el.classList.remove("selected"));
      e.target.closest(".shipping-option")?.classList.add("selected");
      renderCheckoutSummary();
    });
  });

  document.querySelectorAll("input[name='payment']").forEach(radio => {
    radio.addEventListener("change", e => {
      document.querySelectorAll(".pay-opt").forEach(el => el.classList.remove("selected"));
      e.target.closest(".pay-opt")?.classList.add("selected");
    });
  });

  // Submit Order
  document.getElementById("checkout-form").addEventListener("submit", e => {
    e.preventDefault();
    const summary = AppState.getCartSummary();
    if (summary.items.length === 0) return;

    const btn = document.getElementById("place-order-btn");
    btn.disabled = true;
    btn.textContent = "Verifying Order...";

    const orderId = "EMP-" + Math.floor(100000 + Math.random() * 900000);
    const fullName = document.getElementById("co-name").value;
    const city = document.getElementById("co-city").value;

    setTimeout(() => {
      AppState.clearCart();
      document.getElementById("checkout-wrapper").innerHTML = `
        <div class="glass-card" style="max-width:680px; margin:48px auto; padding:64px 32px; text-align:center;">
          <div style="width:64px;height:64px;border-radius:50%;border:1px solid var(--status-in-stock);color:var(--status-in-stock);display:flex;align-items:center;justify-content:center;margin:0 auto 24px;font-size:1.75rem;">✓</div>
          <span class="micro-label">Order Confirmed</span>
          <h1 style="font-family:var(--font-display); font-size:2.5rem; margin:12px 0 16px;">Time Isn’t Bought. It’s Commanded.</h1>
          <p style="color:var(--text-secondary); margin-bottom:24px;">Thank you, <strong style="color:var(--text-primary);">${fullName}</strong>. Your timepiece vault order <strong style="font-family:var(--font-mono); color:var(--accent-gold);">${orderId}</strong> is scheduled for insured dispatch to ${city}.</p>
          <a href="index.html" class="btn btn-primary">Continue Exploring</a>
        </div>`;
    }, 900);
  });
});
