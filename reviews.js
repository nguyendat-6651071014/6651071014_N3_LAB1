document.addEventListener("DOMContentLoaded", () => {
    const form = $("#reviewForm");
    if (!form)
        return;
    const id = new URLSearchParams(location.search).get("id");
    const key = "camerapro_reviews_" + id;
    function draw() { const reviews = JSON.parse(localStorage.getItem(key) || "[]"); const list = $("#reviewList"), summary = $("#reviewSummary"); const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : "Chưa có"; summary.innerHTML = `<b>${avg}</b> / 5 · ${reviews.length} đánh giá`; list.innerHTML = reviews.map(r => `<div class="review-item"><b>${escapeHTML(r.name)}</b><span>${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span><p>${escapeHTML(r.content)}</p><small>${r.date}</small></div>`).join("") || "<p class='muted'>Chưa có đánh giá. Hãy là người đầu tiên chia sẻ.</p>"; }
    function escapeHTML(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
    form.onsubmit = e => {
        e.preventDefault();
        if (!id) {
            toast("Không xác định được sản phẩm");
            return;
        }
        const reviews = JSON.parse(localStorage.getItem(key) || "[]");
        reviews.unshift({ name: $("#reviewName").value.trim(), rating: +$("#reviewRating").value, content: $("#reviewContent").value.trim(), date: new Date().toLocaleDateString("vi-VN") });
        localStorage.setItem(key, JSON.stringify(reviews));
        form.reset();
        draw();
        toast("Đã lưu đánh giá trên trình duyệt");
    };
    draw();
});

