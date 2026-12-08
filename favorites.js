document.addEventListener("DOMContentLoaded", () => {
    const host = $("#favoriteProducts");
    if (!host)
        return;
    const ids = JSON.parse(localStorage.getItem("camerapro_favorites") || "[]");
    const products = ids.map(id => CameraProData.find(id)).filter(Boolean);
    host.innerHTML = products.length ? products.map(productCard).join("") : '<div class="empty-state"><h3>Chưa có sản phẩm yêu thích</h3><p>Bấm biểu tượng trái tim ở sản phẩm để lưu lại.</p><a class="btn btn-primary" href="cameras.html">Khám phá máy ảnh</a></div>';
    renderFavoriteButtons();
});

