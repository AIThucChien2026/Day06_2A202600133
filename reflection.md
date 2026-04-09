# Individual Reflection — Hào (2A202600133)

**Nhóm:** Nhom24-403 | **Dự án:** AI Teaching Assistant (Socratic Method) — Track VinSchool

---

## 1. Role cụ thể trong nhóm

**UX Designer + Prototype Developer + Demo Lead.** Phụ trách thiết kế trải nghiệm người dùng, xây dựng giao diện prototype chatbot bằng HTML/CSS/JS, và dẫn dắt phần trình bày demo trước các nhóm khác.

---

## 2. Phần phụ trách cụ thể

- **SPEC Phần 1 — AI Product Canvas:** Viết bảng Canvas 3 cột (Value / Trust / Feasibility), xác định rõ AI đóng vai trò Augmentation (gợi ý, không làm thay), thiết kế Learning Signal (user correction → database → fine-tune prompt).
- **SPEC Phần 6 — Mini AI spec (1 trang):** Tóm tắt chiến lược kỹ thuật: Gemini 2.5 Flash, core logic Socratic 5 gợi ý, constraints giọng văn Vinschool, eval target (Helpfulness ≥ 80%, Teacher Acceptance ≥ 85%), risk mitigation (jailbreak, data flywheel).
- **Prototype UI (HTML/CSS/JS):** Xây dựng toàn bộ giao diện prototype (`prototype/index.html`, `style.css`, `app.js`, `scenarios.js`) bao gồm:
  - Layout LMS-style với icon sidebar, header bar có logo Vinschool, status badge
  - Giao diện chat với avatar, bubble messages, typing indicator animation (3 dots bounce)
  - Hint counter bar hiển thị số gợi ý đã dùng (5 dots, dùng đến đâu đổi màu đến đó)
  - 4 Scenario cards để chọn kịch bản demo (Happy Path, Guardrails, Low Confidence, Failure Recovery)
  - Quick action buttons cho mỗi bước trong kịch bản, giúp demo tương tác mượt
  - Responsive design, gradient styling, glassmorphism effects (`style.css` — 12,206 bytes)
  - Hệ thống kịch bản đầy đủ (`scenarios.js` — 16,834 bytes) với nội dung hội thoại mẫu cho 4 paths
- **Demo script 5 phút:** Viết kịch bản trình bày, phân vai, và dẫn dắt phần demo.

---

## 3. SPEC phần nào mạnh nhất, phần nào yếu nhất? Vì sao?

**Mạnh nhất: Phần 4 — Top 3 Failure Modes (do Hậu viết).** Ba failure mode được chọn rất sát thực tế sử dụng:
- AI Hallucination (dùng kiến thức sai lớp)
- Prompt Injection/Moi đáp án (học sinh cố jailbreak)
- Out-of-Scope (hỏi sai môn đang chọn)

Mỗi failure đều có mitigation cụ thể, không chung chung. Đặc biệt phần Red Teaming Scenarios với 3 kịch bản adversarial rất thực tế và có thể test ngay trên prototype.

**Yếu nhất: Phần 5 — ROI 3 kịch bản.** Mặc dù số liệu được tính toán rõ ràng, nhưng cách ước tính Benefit dựa trên "giá trị quy đổi" (1 request = 5 phút gia sư = 12,500 VNĐ) có phần lạc quan. Trong thực tế, không phải mọi request AI đều thay thế được 5 phút gia sư thật — nhiều request có thể chỉ là câu hỏi đơn giản hoặc AI trả lời chưa đủ sâu. Ngoài ra, 3 kịch bản chủ yếu chỉ khác nhau về số user, chưa thể hiện rõ sự khác biệt về chất lượng dịch vụ hay độ phức tạp triển khai.

---

## 4. Đóng góp cụ thể khác

- **Xây dựng Prototype UI hoàn chỉnh:** Thiết kế và code toàn bộ giao diện prototype từ đầu — bao gồm layout LMS-style, hệ thống chat với typing animation, hint counter 5 bước, 4 scenario cards tương tác, và quick action buttons. Đảm bảo prototype phản ánh đúng flow Socratic 5 gợi ý để demo trước các nhóm khác.
- **Ghép nối Frontend ↔ Backend:** Hỗ trợ Hậu kết nối Frontend với FastAPI backend.
- **Debug UI responsiveness:** Phát hiện và sửa lỗi layout prototype bị vỡ trên màn hình nhỏ, xử lý overflow cho chat area và scenario cards.
- **Chuẩn bị data test:** Tạo 3 bài tập mẫu (Toán 10 — Parabol, Vật lý 10 — Newton 2, Toán 10 — Hệ phương trình) hỗ trợ prototype.

---

## 5. 1 điều học được trong hackathon mà trước đó chưa biết

Trước hackathon, tôi nghĩ việc chọn Automation hay Augmentation chỉ là một câu hỏi lý thuyết đơn giản. Nhưng khi thực sự thiết kế sản phẩm, tôi nhận ra đây là **quyết định thiết kế cốt lõi** ảnh hưởng đến mọi thứ: từ cách viết System Prompt (cấm đưa đáp án vs khuyến khích đưa đáp án), cách thiết kế UI (có nút "Xem đáp án" hay không), đến cách đo lường thành công (Completion Rate vs Response Accuracy).

Cụ thể: Vì chọn Augmentation, chúng tôi phải thiết kế constraint "tối đa 5 gợi ý" — điều này buộc AI phải gợi ý chất lượng ngay từ đầu thay vì kéo dài vô hạn. Nếu chọn Automation, toàn bộ logic sản phẩm sẽ khác hoàn toàn. Bài học: Auto/Aug không phải checkbox, mà là **compass** định hướng mọi quyết định sản phẩm.

---

## 6. Nếu làm lại, đổi gì?

**Xây UI đơn giản hơn ở giai đoạn đầu, dành thời gian cho tích hợp API sớm hơn.**

Cụ thể: Tôi dành gần 3 tiếng sáng Day 6 để build Prototype với 4 scenarios hardcoded (`scenarios.js` — 16,834 bytes) và styling chi tiết (`style.css` — 12,206 bytes). Kết quả là prototype rất đẹp và demo mượt, nhưng mất thời gian ghép với API thật. Nếu làm lại, tôi sẽ:
1. Dùng 1 tiếng build UI tối giản (chỉ cần input box + chat bubble)
Như vậy nhóm sẽ có Working Prototype sớm hơn ít nhất 1.5 tiếng, có thêm thời gian để test edge cases và cải thiện prompt.

---

## 7. AI giúp gì? AI sai/mislead ở đâu?

### AI giúp:
- **Antigravity (Gemini) giúp scaffold code prototype nhanh chóng:** Khung HTML/CSS/JS của prototype được generate ban đầu bằng AI, sau đó tôi customize lại layout LMS-style, thêm scenario cards, hint counter, typing animation. Tiết kiệm khoảng 1-2 tiếng so với viết từ đầu.
- **Brainstorm Canvas:** Dùng AI để liệt kê các câu hỏi cần trả lời trong cột Trust và Feasibility. AI gợi ý được "cost per request" và "latency target" mà ban đầu nhóm chưa nghĩ tới.
- **Viết Mock Scenarios:** AI giúp generate nội dung hội thoại mẫu cho 4 paths (Happy, Guardrails, Low Confidence, Failure) trong `scenarios.js`, giúp demo nhìn tự nhiên và sát thực tế.

### AI sai/mislead:
- **Scope creep nghiêm trọng:** AI liên tục gợi ý thêm tính năng (RAG toàn bộ SGK, dashboard cho giáo viên, analytics real-time, upload ảnh bài tập) khiến tôi muốn đề xuất mở rộng scope vượt khả năng hackathon 1 ngày. Phải tự nhắc mình "freeze feature, focus demo" để không bị cuốn theo.
- **CSS over-engineering:** AI generate styling quá phức tạp cho prototype (gradient layers, glassmorphism, animation keyframes) — trông đẹp nhưng tốn thời gian debug responsive trên các kích thước màn hình khác nhau. Đơn giản hơn sẽ tiết kiệm thời gian hơn trong bối cảnh hackathon.
- **Mock response logic không phản ánh Socratic:** Ban đầu AI generate hàm `getMockResponse()` trả về câu trả lời dạng "giải thích kiến thức" thay vì "đặt câu hỏi gợi mở". Tôi phải sửa lại để response đúng tinh thần Socratic (hỏi ngược lại học sinh thay vì giảng bài). Bài học: **AI không hiểu sâu logic pedagogy**, cần người review kỹ để đảm bảo output đúng với phương pháp giáo dục.
