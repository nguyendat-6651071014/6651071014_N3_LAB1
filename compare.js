document.addEventListener("DOMContentLoaded", () => {
    const selects = [$("#compareCamera1"), $("#compareCamera2"), $("#compareCamera3")];
    if (!selects[0])
        return;
    selects.forEach((s, i) => { s.add(new Option("Chọn máy ảnh " + (i + 1), "")); CameraProData.cameras.forEach(p => s.add(new Option(p.model, p.id))); });
    selects[0].value = "cr50";
    selects[1].value = "fxs20";
    $("#compareButton").onclick = () => {
        const chosen = selects.map(s => CameraProData.find(s.value)).filter(Boolean);
        const out = $("#compareResult");
        if (chosen.length < 2) {
            out.innerHTML = '<p class="empty-state">Chọn ít nhất hai máy để so sánh.</p>';
            return;
        }
        const rows = [["Thương hiệu", "brand"], ["Dòng máy", "family"], ["Loại máy", "type"], ["Cảm biến", "sensor"], ["Độ phân giải", "resolution"], ["Ngàm", "mount"], ["Tình trạng", "condition"], ["Giá", "price"], ["Tồn kho", "stock"]];
        const beginner=chosen.slice().sort((a,b)=>a.price-b.price)[0]; const longterm=chosen.slice().sort((a,b)=>((b.sensor==="Full Frame")*2+(parseFloat(b.resolution)||0)/20)-( (a.sensor==="Full Frame")*2+(parseFloat(a.resolution)||0)/20))[0];
        out.innerHTML = `<div class="compare-advice"><h3>Gợi ý chọn mua</h3><p><b>Người mới bắt đầu:</b> ${beginner.model} — ${formatPrice(beginner.price)}. ${beginner.price<30000000?"Chi phí vào hệ thống dễ chịu hơn, dành ngân sách cho ống kính và học kỹ thuật.":"Đây là lựa chọn đầu tư tương đối lớn; cân nhắc máy rẻ hơn nếu mới làm quen."}</p><p><b>Người chơi lâu dài / muốn nâng cấp:</b> ${longterm.model} — phù hợp hơn nếu bạn cần ${longterm.sensor==="Full Frame"?"chất lượng ảnh và khả năng kiểm soát độ sâu trường ảnh của Full Frame":"độ phân giải/khả năng mở rộng trong hệ máy"}. </p><p><b>Có nên lên đời?</b> Chỉ nên nâng cấp khi máy hiện tại thiếu một tính năng cụ thể (lấy nét, chống rung, tốc độ, video hoặc hệ ống kính), không nên đổi chỉ vì đời máy mới.</p></div><div class="table-wrap"><table class="compare-table"><thead><tr><th>Thông số</th>${chosen.map(p => `<th>${p.model}</th>`).join("")}</tr></thead><tbody>${rows.map(([label, key]) => `<tr><th>${label}</th>${chosen.map(p => `<td>${key === "price" ? formatPrice(p[key]) : p[key]}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    };
});

