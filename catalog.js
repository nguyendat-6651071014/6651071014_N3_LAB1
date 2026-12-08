document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(location.search), query = (params.get("search") || "").toLocaleLowerCase("vi");
    const cameras = $("#cameraProducts");
    if (cameras) {
        const brand = $("#brandFilter"), type = $("#typeFilter"), sensor = $("#sensorFilter"), condition = $("#conditionFilter"), price = $("#priceFilter"), sort = $("#sortFilter");
        if (params.get("brand"))
            brand.value = params.get("brand");
        if (params.get("type"))
            type.value = params.get("type");
        if (query) {
            const input = document.querySelector(".search-form input");
            if (input)
                input.value = params.get("search");
        }
        function draw() {
            let list = [...CameraProData.cameras];
            const q = query.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
            list = list.filter(p => { const hay = [p.brand, p.family, p.model, p.type, p.sensor, p.mount].join(" ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); return (!q || hay.includes(q)) && (brand.value === "all" || p.brand === brand.value) && (type.value === "all" || p.type === type.value) && (sensor.value === "all" || p.sensor === sensor.value) && (condition.value === "all" || p.condition === condition.value) && (price.value === "all" || p.price <= Number(price.value)); });
            if (sort.value === "price-asc")
                list.sort((a, b) => a.price - b.price);
            if (sort.value === "price-desc")
                list.sort((a, b) => b.price - a.price);
            if (sort.value === "name")
                list.sort((a, b) => a.model.localeCompare(b.model));
            $("#resultCount").textContent = `${list.length} sản phẩm`;
            cameras.innerHTML = list.length ? list.map(productCard).join("") : '<div class="empty-state">Không tìm thấy sản phẩm phù hợp. Hãy thử thay đổi bộ lọc.</div>';
            renderFavoriteButtons();
        }
        [brand, type, sensor, condition, price, sort].forEach(x => x.addEventListener("change", draw));
        $("#resetFilters").onclick = () => { [brand, type, sensor, condition, price].forEach(x => x.value = "all"); sort.value = "default"; draw(); };
        draw();
    }
    const lensEl = $("#lensProducts");
    if (lensEl) {
        const brand = $("#lensBrandFilter"), mount = $("#lensMountFilter"), kind = $("#lensTypeFilter");
        function drawLenses() { let list = CameraProData.lenses.filter(p => (brand.value === "all" || p.brand === brand.value) && (mount.value === "all" || p.mount === mount.value) && (kind.value === "all" || p.lensType === kind.value)); $("#lensCount").textContent = `${list.length} ống kính`; lensEl.innerHTML = list.map(productCard).join(""); renderFavoriteButtons(); }
        [brand, mount, kind].forEach(x => x.addEventListener("change", drawLenses));
        drawLenses();
    }
    const acc = $("#accessoryProducts");
    if (acc)
        acc.innerHTML = CameraProData.accessories.map(productCard).join("");
});

