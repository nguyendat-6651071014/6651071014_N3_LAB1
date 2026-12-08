document.addEventListener("DOMContentLoaded", () => {
    const el = document.getElementById("featuredProducts");
    if (el)
        el.innerHTML = CameraProData.cameras.slice(0, 8).map(productCard).join("");
    renderFavoriteButtons();
});

