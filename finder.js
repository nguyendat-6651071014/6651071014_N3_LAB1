document.addEventListener("DOMContentLoaded", () => {
    const form = $("#cameraFinderForm");
    if (!form)
        return;
    form.onsubmit = e => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(form).entries());
        let results = CameraProData.cameras.filter(p => p.stock > 0).map(p => {
            let score = 0, reasons = [];
            if (d.brand !== "all") {
                if (p.brand === d.brand) {
                    score += 4;
                    reasons.push("Đúng thương hiệu mong muốn");
                }
                else
                    score -= 4;
            }
            if (d.sensor !== "all") {
                if (p.sensor === d.sensor) {
                    score += 3;
                    reasons.push("Đúng loại cảm biến");
                }
                else
                    score -= 2;
            }
            if (d.budget !== "all") {
                if (p.price <= +d.budget) {
                    score += 4;
                    reasons.push("Nằm trong ngân sách");
                }
                else
                    score -= 5;
            }
            const text = (p.description + " " + p.features.join(" ")).toLowerCase();
            const terms = { travel: ["du lịch", "nhỏ gọn"], portrait: ["chân dung"], video: ["video", "vlog"], professional: ["full frame", "chuyên sâu"], beginner: ["người mới", "nhỏ gọn"] };
            if (terms[d.purpose].some(x => text.includes(x))) {
                score += 2;
                reasons.push("Có đặc điểm phù hợp mục đích");
            }
            if (d.experience === "professional" && p.sensor === "Full Frame")
                score += 2;
            if (d.experience === "beginner" && ["Mirrorless", "Compact"].includes(p.type))
                score += 2;
            let lensMsg = "";
            if (d.existingLens !== "none") {
                const match = (d.existingLens === "canon-rf" && ["RF", "RF-S"].includes(p.mount)) || (d.existingLens === "canon-ef" && ["EF", "RF", "RF-S"].includes(p.mount)) || (d.existingLens === "fuji-x" && p.mount === "X") || (d.existingLens === "sony-e" && ["E", "FE"].includes(p.mount));
                if (match) {
                    score += 4;
                    reasons.push("Có khả năng tận dụng hệ ống kính hiện có");
                    lensMsg = "Cần xác minh chính xác model và ngàm chuyển nếu cần.";
                }
                else {
                    score -= 3;
                    lensMsg = "Khác hệ ngàm với ống kính hiện tại.";
                }
            }
            return { ...p, score, reasons, lensMsg };
        }).filter(p => p.score > -2).sort((a, b) => b.score - a.score || a.price - b.price || a.model.localeCompare(b.model, "vi")).slice(0, 6);
        $("#finderResult").innerHTML = results.length ? `<h2>Kết quả gợi ý</h2><div class="product-grid">${results.map(p => `<div class="finder-result-card">${productCard(p)}<p class="finder-reason">${p.reasons.join(" · ")} ${p.lensMsg}</p></div>`).join("")}</div>` : '<div class="empty-state">Chưa có gợi ý phù hợp. Hãy nới ngân sách hoặc thay đổi tiêu chí.</div>';
        renderFavoriteButtons();
    };
});

