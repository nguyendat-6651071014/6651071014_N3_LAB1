document.addEventListener("DOMContentLoaded", () => {
    const host = $("#productDetail");
    if (!host)
        return;
    const id = new URLSearchParams(location.search).get("id");
    const p = CameraProData.find(id);
    if (!p) {
        host.innerHTML = '<div class="empty-state"><h2>Không tìm thấy sản phẩm</h2><a class="btn btn-primary" href="cameras.html">Quay lại danh mục</a></div>';
        return;
    }
    const isCamera = CameraProData.cameras.some(x => x.id === id), isLens = CameraProData.lenses.some(x => x.id === id);
    host.innerHTML = `<div class="detail-art">${p.image ? `<img class="detail-photo" src="${p.image}" alt="${p.model}" onerror="this.parentElement.innerHTML='<span>Ảnh thật đang cập nhật</span>'">` : `<span class="no-photo-label">Ảnh thật đang được cập nhật</span>`}<small>${p.condition || "New"}</small></div><div class="detail-copy"><span class="eyebrow">${p.brand || "ACCESSORY"} / ${p.family || p.mount || "GEAR"}</span><h1>${p.model}</h1><p class="detail-desc">${p.description}</p><div class="detail-price">${formatPrice(p.price)} ${p.oldPrice ? `<del>${formatPrice(p.oldPrice)}</del>` : ""}</div><div class="stock-line">Tình trạng: <b>${p.condition || "New"}</b> · Còn ${p.stock} sản phẩm trong kho</div><section class="condition-report"><h3>Báo cáo tình trạng sản phẩm</h3><p>${p.conditionDetail || "Tình trạng ngoại hình và chức năng được xác nhận theo từng sản phẩm trước khi giao."}</p>${isLens ? `<p>${p.lensCondition || "Kiểm tra kính, bụi/mốc, vòng zoom/lấy nét và AF trước khi giao."}</p>` : isCamera ? `<ul><li>Thân máy: kiểm tra trầy xước, móp cạnh, cao su và hot shoe.</li><li>Cảm biến: kiểm tra bụi, vết xước và điểm bất thường bằng ảnh test.</li><li>Màn hình/kính ngắm: kiểm tra điểm chết, ám màu và cảm ứng.</li><li>Màn trập, lấy nét, nút bấm, pin và cổng kết nối: kiểm tra vận hành trước khi giao.</li><li>Số lần chụp (shutter count): cung cấp theo kết quả kiểm tra thực tế của từng thân máy.</li></ul>` : ""}<p class="discount-reason">${p.discountPercent ? `Giảm ${p.discountPercent}% — ${p.discountReason}` : ""}</p></section>${isCamera ? `<div class="spec-grid"><div><small>Loại máy</small><b>${p.type}</b></div><div><small>Cảm biến</small><b>${p.sensor}</b></div><div><small>Độ phân giải</small><b>${p.resolution}</b></div><div><small>Ngàm</small><b>${p.mount}</b></div></div><label class="variant-label">Màu sắc<select id="detailColor">${(p.colors || []).map(c => `<option>${c.name} — còn ${c.stock}</option>`).join("")}</select></label>` : isLens ? `<div class="spec-grid"><div><small>Ngàm</small><b>${p.mount}</b></div><div><small>Tiêu cự</small><b>${p.focalLength}</b></div><div><small>Khẩu độ</small><b>${p.aperture}</b></div><div><small>Loại</small><b>${p.lensType}</b></div><div><small>Định dạng</small><b>${p.format}</b></div></div>` : ""}<div class="detail-buttons"><button class="btn btn-primary" id="detailAdd" ${p.stock < 1 ? "disabled" : ""}>${p.stock < 1 ? "Hết hàng" : "Mua ngay"}</button><button class="btn btn-outline" id="detailFav">♡ Yêu thích</button></div>${isCamera ? `<p class="compat-hint">Ngàm máy ${p.mount}. <a href="lenses.html">Kiểm tra ống kính tương thích →</a></p>` : ""}</div>`;
    $("#detailAdd").onclick = () => addToCart(id);
    const fav = $("#detailFav");
    const update = () => fav.textContent = (JSON.parse(localStorage.getItem("camerapro_favorites") || "[]").includes(id) ? "♥ Đã yêu thích" : "♡ Yêu thích");
    update();
    fav.onclick = () => { favoriteToggle(id); update(); };
    document.title = p.model + " | Camera của riêng bạn";
});

