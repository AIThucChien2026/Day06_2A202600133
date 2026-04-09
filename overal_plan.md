# Kế hoạch Tổng thể (Overall Plan) - Hackathon Day 06
**Dự án:** AI Teaching Assistant (24/7) - Track Vinschool
**Nhóm:** Nhom01-403 (Hào, Tú, Hậu)

---

## 1. Lộ trình Triển khai (Roadmap)

Dựa trên yêu cầu của Hackathon Day 06, lộ trình đi đến Demo Prototype được chia thành 4 giai đoạn chính, bám sát các mốc thời gian (Milestones) của Ban tổ chức:

### Giai đoạn 1: Hoàn thiện SPEC Final (Trước 13:00 - M3)
- Chuyển đổi `spec-draft.md` sang định dạng `spec-final.md` chuẩn 6 phần.
- Cụ thể hóa User Stories (4 paths) cho tính năng "Chat gợi ý Socratic".
- Xác định Eval metrics (ưu tiên Precision để tránh AI dạy sai kiến thức).
- Tính toán ROI cho 3 kịch bản.

### Giai đoạn 2: Xây dựng Working Prototype (Trước 11:00 - M2 phải có ít nhất Mock, hướng tới Working)
- Xây dựng giao diện Chat UI đơn giản.
- Tích hợp Gemini API với System Prompt chặt chẽ: *"Đóng vai gia sư, dùng Socratic method, tối đa 5 lần gợi ý, tuyệt đối không đưa đáp án"*.
- Chuẩn bị 2-3 ngữ cảnh bài tập (Toán/Lý) cố định (Hardcoded Context) thay vì làm RAG toàn diện để kịp tiến độ.
- Đảm bảo có ít nhất 1 luồng gọi AI thật để đạt điểm "Working prototype".
- Viết `prototype-readme.md`.

### Giai đoạn 3: Chuẩn bị Demo & Presentation (14:00 - 15:30 - M4)
- Thiết kế Poster/Slides (`demo-slides.pdf`) tóm tắt Problem → Solution → Auto/Aug → Demo flow.
- Viết kịch bản Demo (Demo script - 5 phút): Phân vai ai nói gì, show gì.
- Dry run: Chạy thử luồng Demo với các kịch bản chuẩn bị sẵn để đảm bảo AI không bị "ảo giác" lúc trình bày.

### Giai đoạn 4: Demo Round & Hoàn thành Deliverables Cá nhân (16:00 - 23:59)
- Tham gia trình bày tại Zone (M5).
- Lắng nghe và chấm điểm các nhóm khác (`feedback.md`).
- Viết báo cáo cá nhân (`reflection.md`), đảm bảo đủ 7 phần và không copy-paste.
- Nộp bài lên LMS (2 repo: 1 nhóm, 1 cá nhân).

---

## 2. Phân công Công việc (Division of Labor)

Để đảm bảo khối lượng công việc được phân bổ đều và tận dụng thế mạnh của từng thành viên (Hào, Tú, Hậu), dưới đây là bảng phân công chi tiết:

### Thành viên 1: Hào
*Trọng tâm: Trải nghiệm người dùng, UI & Kịch bản.*
- **SPEC:** Viết Phần 1 (AI Product Canvas) và Phần 6 (Mini AI spec).
- **Prototype:** Xây dựng Frontend/UI cho Chatbot (Mock UI bằng HTML/JS hoặc React/Claude Artifacts).
- **Demo:** Viết Demo script (5 phút trình bày) và chịu trách nhiệm chính dẫn dắt phần demo live.
- **Cá nhân:** Nộp repo cá nhân với `feedback.md` và `reflection.md`.

### Thành viên 2: Tú
*Trọng tâm: AI Logic, Prompt Engineering & Tích hợp.*
- **SPEC:** Viết Phần 2 (User Stories - 4 paths) và Phần 3 (Eval metrics + threshold).
- **Prototype:** Viết System Prompt (Prompt Engineering), cấu hình và gọi Gemini API. Đảm bảo AI tuân thủ nguyên tắc Socratic. Lưu log test prompt.
- **Demo:** Thiết kế Poster/Slides (`demo-slides.pdf`) trực quan, dễ đọc từ xa.
- **Cá nhân:** Nộp repo cá nhân với `feedback.md` và `reflection.md`.

### Thành viên 3: Hậu
*Trọng tâm: Rủi ro, Quản lý hệ thống & Đóng gói.*
- **SPEC:** Viết Phần 4 (Top 3 failure modes) và Phần 5 (ROI 3 kịch bản).
- **Prototype:** Ghép nối Frontend của Hào và API của Tú thành Working Prototype hoàn chỉnh. Chuẩn bị hardcoded data (đề bài Toán/Lý). Viết `prototype-readme.md`.
- **Testing:** Đóng vai học sinh (Red Teaming) để test các Failure Modes (ví dụ: cố tình moi đáp án) trước giờ Demo.
- **Quản trị:** Gom file đẩy lên Repo Nhóm. Đảm bảo không sót file nào trước 23:59.
- **Cá nhân:** Nộp repo cá nhân với `feedback.md` và `reflection.md`.

---

## 3. Timeline Tóm tắt trong ngày (Hackathon Day 06)
- **09:00 - 10:00:** Chốt phân công, review `spec-draft.md`, bắt tay vào code UI (Hào) & test Prompt (Tú). Hậu chuẩn bị form SPEC.
- **11:00 (M2):** Có giao diện Mock UI. Báo cáo GV.
- **11:00 - 13:00:** Ghép API vào UI -> Working Prototype. Hoàn thiện `spec-final.md`.
- **13:00 (M3):** Code freeze (hoặc hạn chế sửa code).
- **14:00 - 15:30 (M4):** Làm Slides, Dry run Demo, tinh chỉnh lại nội dung trình bày.
- **16:00 (M5):** Demo Time!
- **Tối (trước 23:59):** Hoàn thiện `feedback.md`, `reflection.md` cá nhân và Submit.