document.addEventListener("DOMContentLoaded", () => {
    const form = $("#contactForm");
    if (!form)
        return;
    form.onsubmit = e => { e.preventDefault(); const msg = { name: $("#contactName").value.trim(), email: $("#contactEmail").value.trim(), subject: $("#contactSubject").value, message: $("#contactMessage").value.trim(), date: new Date().toISOString() }; const all = JSON.parse(localStorage.getItem("camerapro_messages") || "[]"); all.push(msg); localStorage.setItem("camerapro_messages", JSON.stringify(all)); $("#contactFeedback").textContent = "Đã lưu yêu cầu demo trên trình duyệt. Đây chưa phải hệ thống gửi email thật."; form.reset(); };
});

