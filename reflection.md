# Individual Reflection — Hào (2A202600133)

**Nhóm:** Nhom24-403 | **Dự án:** AI Teaching Assistant (Socratic Method) — Track VinSchool

---

## 1. Role cụ thể trong nhóm

**UX Designer + Frontend Developer + Demo Lead.** Phụ trách thiết kế trải nghiệm người dùng, xây dựng giao diện chatbot prototype, và dẫn dắt phần trình bày demo trước các nhóm khác.

---

## 2. Phần phụ trách cụ thể

- **SPEC Phần 1 — AI Product Canvas:** Viết toàn bộ bảng Canvas 3 cột (Value / Trust / Feasibility), xác định rõ AI đóng vai trò Augmentation (gợi ý, không làm thay), thiết kế Learning Signal (user correction → database → fine-tune prompt).
- **SPEC Phần 6 — Mini AI spec (1 trang):** Tóm tắt chiến lược kỹ thuật: Gemini 2.5 Flash, core logic Socratic 5 gợi ý, constraints giọng văn Vinschool, eval target (Helpfulness ≥ 80%, Teacher Acceptance ≥ 85%), risk mitigation (jailbreak, data flywheel).
- **Frontend/UI — AiTutorPanel (React/TypeScript):** Xây dựng component chính `AiTutorPanel.tsx` (~636 dòng code) với đầy đủ các tính năng:
  - Màn hình chọn Khối lớp (Lớp 1-12, phân nhóm Tiểu học/THCS/THPT)
  - Màn hình chọn Môn học (12 môn với icon và color riêng)
  - Giao diện chat với ChatSession management, History sidebar, suggested questions
  - Responsive design, gradient headers, typing animation
- **Mock Prototype (HTML/CSS/JS):** Xây dựng prototype ban đầu (`prototype/index.html`, `style.css`, `app.js`, `scenarios.js`) với 4 kịch bản demo cố định (Happy Path, Guardrails, Low Confidence, Failure Recovery).
- **Demo script 5 phút:** Viết kịch bản trình bày, phân vai, và dẫn dắt phần demo live tại zone.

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

- **Ghép nối Frontend ↔ Backend:** Hỗ trợ Hậu kết nối React Frontend với FastAPI backend của Tú, cấu hình CORS và endpoint `/api/chat` để gọi Gemini API thật.
- **Debug UI responsiveness:** Phát hiện và sửa lỗi History sidebar bị tràn trên màn hình nhỏ, thêm `scrollbarWidth: "thin"` và overflow handling.
- **Review Prompt:** Góp ý cho Tú về `analysis_prompt.py` — đề xuất thêm label `low_confidence` cho trường hợp đề bài thiếu thông số, giúp AI không cố giải bài thiếu dữ kiện.
- **Chuẩn bị data test:** Tạo 3 bài tập mẫu (Toán 10 — Parabol, Vật lý 10 — Newton 2, Toán 10 — Hệ phương trình) để Hậu dùng trong Red Teaming.

---

## 5. 1 điều học được trong hackathon mà trước đó chưa biết

Trước hackathon, tôi nghĩ việc chọn Automation hay Augmentation chỉ là một câu hỏi lý thuyết đơn giản. Nhưng khi thực sự thiết kế sản phẩm, tôi nhận ra đây là **quyết định thiết kế cốt lõi** ảnh hưởng đến mọi thứ: từ cách viết System Prompt (cấm đưa đáp án vs khuyến khích đưa đáp án), cách thiết kế UI (có nút "Xem đáp án" hay không), đến cách đo lường thành công (Completion Rate vs Response Accuracy).

Cụ thể: Vì chọn Augmentation, chúng tôi phải thiết kế constraint "tối đa 5 gợi ý" — điều này buộc AI phải gợi ý chất lượng ngay từ đầu thay vì kéo dài vô hạn. Nếu chọn Automation, toàn bộ logic sản phẩm sẽ khác hoàn toàn. Bài học: Auto/Aug không phải checkbox, mà là **compass** định hướng mọi quyết định sản phẩm.

---

## 6. Nếu làm lại, đổi gì?

**Xây UI đơn giản hơn ở giai đoạn đầu, dành thời gian cho tích hợp API sớm hơn.**

Cụ thể: Tôi dành gần 3 tiếng sáng Day 6 để build Mock Prototype với 4 scenarios hardcoded (`scenarios.js` — 16,834 bytes) và styling chi tiết (`style.css` — 12,206 bytes). Kết quả là mock rất đẹp nhưng mất thời gian ghép với API thật. Nếu làm lại, tôi sẽ:
1. Dùng 1 tiếng build UI tối giản (chỉ cần input box + chat bubble)
2. Ghép API của Tú ngay từ 10:00 sáng
3. Dùng thời gian còn lại polish UI sau khi flow API đã chạy ổn

Như vậy nhóm sẽ có Working Prototype sớm hơn ít nhất 1.5 tiếng, có thêm thời gian để test edge cases và cải thiện prompt.

---

## 7. AI giúp gì? AI sai/mislead ở đâu?

### AI giúp:
- **Antigravity (Gemini) giúp scaffold code React nhanh chóng:** Component `AiTutorPanel.tsx` được generate khung ban đầu bằng AI, sau đó tôi customize lại logic chọn Lớp → Môn → Chat, thêm ChatSession management và History sidebar. Tiết kiệm khoảng 1-2 tiếng so với viết từ đầu.
- **Brainstorm Canvas:** Dùng AI để liệt kê các câu hỏi cần trả lời trong cột Trust và Feasibility. AI gợi ý được "cost per request" và "latency target" mà ban đầu nhóm chưa nghĩ tới.
- **Viết Mock Scenarios:** AI giúp generate nội dung hội thoại mẫu cho 4 paths (Happy, Guardrails, Low Confidence, Failure) trong `scenarios.js`, giúp demo nhìn tự nhiên và sát thực tế.

### AI sai/mislead:
- **Scope creep nghiêm trọng:** AI liên tục gợi ý thêm tính năng (RAG toàn bộ SGK, dashboard cho giáo viên, analytics real-time, upload ảnh bài tập) khiến tôi suýt mở rộng scope vượt khả năng hackathon 1 ngày. Phải tự nhắc mình "freeze feature, focus demo" để không bị cuốn theo.
- **CSS over-engineering:** AI generate styling quá phức tạp cho Mock Prototype (gradient layers, glassmorphism, animation keyframes) — trông đẹp nhưng tốn thời gian debug responsive trên các kích thước màn hình khác nhau. Đơn giản hơn sẽ tiết kiệm thời gian hơn trong bối cảnh hackathon.
- **Mock response logic không phản ánh Socratic:** Ban đầu AI generate hàm `getMockResponse()` trả về câu trả lời dạng "giải thích kiến thức" thay vì "đặt câu hỏi gợi mở". Tôi phải sửa lại để response đúng tinh thần Socratic (hỏi ngược lại học sinh thay vì giảng bài). Bài học: **AI không hiểu sâu logic pedagogy**, cần người review kỹ để đảm bảo output đúng với phương pháp giáo dục.
