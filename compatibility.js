document.addEventListener("DOMContentLoaded", () => {
    const c = $("#compatCamera"), l = $("#compatLens"); if (!c || !l) return;
    CameraProData.cameras.forEach(p => c.add(new Option(p.model, p.id)));
    function refresh() {
        const cam = CameraProData.find(c.value); l.innerHTML = ""; if (!cam) return;
        const allowed = CameraProData.lenses.filter(x => { if (cam.mount === "Fixed") return false; if (cam.brand !== x.brand) return false; if (cam.brand === "Canon") return [cam.mount, "RF", "RF-S", "EF", "EF-S"].includes(x.mount) && ((cam.mount.startsWith("RF") && ["RF", "RF-S", "EF", "EF-S"].includes(x.mount)) || (cam.mount === "EF" && ["EF", "EF-S"].includes(x.mount))); if (cam.brand === "Sony") return ["E", "FE"].includes(cam.mount) && ["E", "FE"].includes(x.mount); return cam.brand === "Fujifilm" && cam.mount === "X" && x.mount === "X"; });
        l.add(new Option("Chọn ống kính cùng hệ tương thích", "")); allowed.forEach(x => l.add(new Option(`${x.model} — ${formatPrice(x.price)}`, x.id)));
    }
    c.addEventListener("change", refresh); refresh();
    $("#checkCompatibility").onclick = () => {
        const cam = CameraProData.find(c.value), lens = CameraProData.find(l.value), out = $("#compatResult"); if (!cam || !lens) { out.className = "compat-result bad"; out.textContent = "Máy compact có ống kính cố định hoặc chưa có ống kính phù hợp trong hệ ngàm đã chọn."; return; }
        let ok = cam.brand === lens.brand && ((cam.mount === "RF" && ["RF", "RF-S"].includes(lens.mount)) || (cam.mount === "RF-S" && ["RF", "RF-S"].includes(lens.mount)) || (cam.mount === "EF" && ["EF", "EF-S"].includes(lens.mount)) || (cam.mount === "EF-M" && lens.mount === "EF-M") || (cam.mount === "X" && lens.mount === "X") || (["E", "FE"].includes(cam.mount) && ["E", "FE"].includes(lens.mount)));
        let adapter = (cam.brand === "Canon" && cam.mount.startsWith("RF") && ["EF", "EF-S"].includes(lens.mount)); if (adapter) ok = true;
        out.className = "compat-result " + (ok ? "good" : "bad"); out.innerHTML = `<b>${ok ? "Có thể sử dụng" : "Không tương thích"}</b><p>${ok ? (adapter ? "Cần ngàm chuyển Canon EF-EOS R chính hãng/tương thích. Kiểm tra thêm crop với EF-S." : "Cùng hệ ngàm; xác nhận định dạng cảm biến, firmware và phiên bản ống kính trước khi mua.") : "Không nên mua cặp thiết bị này vì khác hệ ngàm."}</p><p><b>Ống kính:</b> ${lens.model}</p><p><b>Giá tham khảo:</b> ${formatPrice(lens.price)}</p><p><b>Đánh giá:</b> ${lens.price < 10000000 ? "Lựa chọn tiết kiệm, hợp người mới." : lens.price < 25000000 ? "Mức giá tầm trung, đáng cân nhắc nếu cần chất lượng/quãng tiêu cự này." : "Đầu tư cao; chỉ nên mua khi thực sự cần hiệu năng chuyên biệt."}</p>`;
    };
});
