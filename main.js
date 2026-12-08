const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
function toast(message) {
    const el = $("#toast");
    if (!el)
        return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}
function inventoryRead() {
    try { return JSON.parse(localStorage.getItem("camera_store_inventory")) || {}; }
    catch { return {}; }
}
function applyInventory() {
    const saved = inventoryRead();
    [...CameraProData.cameras, ...CameraProData.lenses, ...CameraProData.accessories].forEach(p => {
        if (Number.isFinite(saved[p.id])) p.stock = Math.max(0, saved[p.id]);
    });
}
function inventoryWrite(inventory) { localStorage.setItem("camera_store_inventory", JSON.stringify(inventory)); }
applyInventory();
function cartRead() {
    try {
        return JSON.parse(localStorage.getItem("camerapro_cart")) || [];
    }
    catch {
        return [];
    }
}
function cartWrite(items) { localStorage.setItem("camerapro_cart", JSON.stringify(items)); updateHeaderCounts(); }
function formatPrice(value) { return CameraProData.formatPrice(value); }
function updateHeaderCounts() {
    const cart = cartRead();
    const count = cart.reduce((n, x) => n + x.qty, 0);
    $$(".cart-count").forEach(x => x.textContent = count);
    const fav = JSON.parse(localStorage.getItem("camerapro_favorites") || "[]");
    const f = $("#favoriteCount");
    if (f)
        f.textContent = fav.length;
}
function addToCart(id) {
    const p = CameraProData.find(id);
    if (!p)
        return;
    if (p.stock < 1) { toast("Sản phẩm hiện đã hết hàng"); return; }
    let items = cartRead();
    let row = items.find(x => x.id === id);
    if (row && row.qty >= p.stock) { toast("Số lượng trong giỏ đã đạt tồn kho"); return; }
    if (row) row.qty += 1;
    else items.push({ id, qty: 1 });
    cartWrite(items);
    toast("Đã thêm sản phẩm vào giỏ hàng");
}
function favoriteToggle(id) { let a = JSON.parse(localStorage.getItem("camerapro_favorites") || "[]"); a = a.includes(id) ? a.filter(x => x !== id) : [...a, id]; localStorage.setItem("camerapro_favorites", JSON.stringify(a)); updateHeaderCounts(); renderFavoriteButtons(); toast(a.includes(id) ? "Đã thêm vào yêu thích" : "Đã bỏ khỏi yêu thích"); }
function renderFavoriteButtons() { const a = JSON.parse(localStorage.getItem("camerapro_favorites") || "[]"); $$(".favorite-btn").forEach(b => { b.classList.toggle("active", a.includes(b.dataset.id)); b.textContent = a.includes(b.dataset.id) ? "♥" : "♡"; }); }
function productCard(p) { const fav = JSON.parse(localStorage.getItem("camerapro_favorites") || "[]").includes(p.id); const art = p.image ? `<img class="product-photo" src="${p.image}" alt="${p.model}" loading="lazy" onerror="this.remove();this.parentElement.classList.add('no-photo')">` : `<span class="no-photo-label">Ảnh thật đang được cập nhật</span>`; return `<article class="product-card"><div class="product-art ${p.brand?.toLowerCase() || "accessory"}">${art}<span class="art-mark">${p.brand || "GEAR"}</span><span class="condition">${p.condition || "New"}</span>${p.discountPercent ? `<span class="discount-badge">-${p.discountPercent}%</span>` : ""}</div><button class="favorite-btn ${fav ? "active" : ""}" data-id="${p.id}" aria-label="Yêu thích">${fav ? "♥" : "♡"}</button><div class="product-info"><span class="product-brand">${p.brand || "CAMERA CỦA RIÊNG BẠN"}</span><h3><a href="product-detail.html?id=${p.id}">${p.model}</a></h3><p class="product-meta">${p.type || p.mount || p.description.slice(0, 48)} · Tồn kho: ${p.stock}</p><div class="price-row"><b>${formatPrice(p.price)}</b>${p.oldPrice ? `<del>${formatPrice(p.oldPrice)}</del>` : ""}</div><p class="discount-reason">${p.discountReason || "Ưu đãi theo chương trình cửa hàng"}</p><div class="card-actions"><a class="btn btn-small btn-outline" href="product-detail.html?id=${p.id}">Chi tiết</a><button class="btn btn-small btn-primary" data-add="${p.id}" ${p.stock < 1 ? "disabled" : ""}>${p.stock < 1 ? "Hết hàng" : "Mua ngay"}</button></div></div></article>`; }
function bindProductActions(root = document) {
    root.addEventListener("click", e => {
        const add = e.target.closest("[data-add]");
        if (add)
            addToCart(add.dataset.add);
        const fav = e.target.closest(".favorite-btn");
        if (fav)
            favoriteToggle(fav.dataset.id);
    });
}
function setupSearch() {
    $$(".search-form").forEach(form => form.addEventListener("submit", e => {
        e.preventDefault();
        const q = $("input[type=search]", form).value.trim();
        if (q)
            location.href = "cameras.html?search=" + encodeURIComponent(q);
    }));
}
document.addEventListener("DOMContentLoaded", () => {
    updateHeaderCounts();
    setupSearch();
    bindProductActions();
    const t = $(".menu-toggle");
    if (t)
        t.onclick = () => $(".nav").classList.toggle("open");
});

