# SPEC — AI Product Hackathon

**Nhóm:** Nhom01-403 (Hào, Tú, Hậu)
**Track:** ☐ VinFast · ☐ Vinmec · ☑ VinUni-VinSchool · ☐ XanhSM · ☐ Open
**Problem statement (1 câu):** Học sinh Vinschool gặp khó khăn khi làm bài tập ngoài giờ mà không có giáo viên hỗ trợ, AI đóng vai trò gia sư Socratic giúp duy trì luồng tư duy 24/7.

---

## 1. AI Product Canvas

|   | Value | Trust | Feasibility |
|---|-------|-------|-------------|
| **Câu hỏi** | User nào? Pain gì? AI giải gì? | Khi AI sai thì sao? User sửa bằng cách nào? | Cost/latency bao nhiêu? Risk chính? |
| **Trả lời** | **User:** Học sinh Vinschool. <br> **Pain:** Thiếu hỗ trợ cá nhân hóa 24/7; giải pháp hiện có thường chỉ đưa đáp án mà không giải thích. <br> **AI giải:** Đóng vai người dẫn dắt (Socratic method), gợi ý từng bước để học sinh tự tìm ra lời giải, duy trì luồng tư duy liên tục. | **Hệ quả:** Học sinh hiểu sai bản chất kiến thức. <br> **Nhận biết:** AI trích dẫn nguồn từ giáo trình; user phát hiện bước giải mâu thuẫn logic. <br> **Cách sửa:** User phản hồi: "Bước này chưa hiểu" để AI rà soát và hiệu chỉnh ngay. | **Cost:** ~$0.01/quest. <br> **Latency:** <2s (Gemini Flash). <br> **Risk:** AI ảo giác (hallucination) về toán học hoặc bị học sinh "jailbreak" để lấy đáp án. |

**Automation hay augmentation?** ☐ Automation · ☑ **Augmentation**
Justify: *Với mục đích rèn luyện tư duy, AI chỉ cung cấp hướng dẫn để học sinh tự xây dựng lời giải. Đây là sự bổ trợ kiến thức thay vì làm thay hoàn toàn.*

**Learning signal:**

1. **User correction đi vào đâu?** Lưu vào Database dạng `(Context - Error - Correction)` để fine-tune logic sư phạm.
2. **Product thu signal gì để biết tốt lên hay tệ đi?** Học sinh tự đưa ra đáp án đúng sau gợi ý (Signal tăng); Học sinh yêu cầu đáp án liên tục hoặc bỏ ngang session (Signal giảm).
3. **Data thuộc loại nào?** ☐ User-specific · ☑ **Domain-specific** (Giáo trình Vinschool) · ☐ Real-time · ☑ **Human-judgment** · ☐ Khác: ___
   **Có marginal value không?** Có. Dữ liệu hội thoại và các lỗi sai logic phổ biến của học sinh Vinschool là tài sản độc nhất giúp hệ thống vượt trội hơn LLM chung.

---

## 2. User Stories — 4 paths

*Đang cập nhật (Phụ trách: Tú)*

---

## 3. Eval metrics + threshold

*Đang cập nhật (Phụ trách: Tú)*

---

## 4. Top 3 failure modes

*Đang cập nhật (Phụ trách: Hậu)*

---

## 5. ROI 3 kịch bản

*Đang cập nhật (Phụ trách: Hậu)*

---

## 6. Mini AI spec (1 trang)

### Mục tiêu & Chiến lược
Xây dựng Prototype hỗ trợ **Toán và Vật lý** cho học sinh Vinschool, giúp duy trì luồng học tập 24/7 bằng phương pháp Socratic. AI đóng vai trò người gợi mở thay vì đưa đáp án trực tiếp nhằm rèn luyện tính tự lập.

### Kỹ thuật & Logic AI
- **Model:** Gemini 2.5 Flash (ưu tiên tốc độ phản hồi streaming).
- **Core Logic:** Tuyệt đối không đưa đáp án ở lượt đầu. Phân tích Knowledge Gap và đưa ra tối đa **5 gợi ý/bài**. Nếu vượt quá, AI sẽ điều hướng học sinh ghi chú lại để trao đổi với giáo viên trên lớp.
- **Constraints:** Giọng văn thân thiện, sử dụng thuật ngữ chuẩn Vinschool, từ chối các nội dung không liên quan đến phạm vi học tập môn Toán và Vật lý.

### Chất lượng & Rủi ro
- **Eval:** Mục tiêu Helpfulness ≥ 80% (User feedback) và Teacher Acceptance ≥ 85%.
- **Risk Mitigation:** Kiểm soát rủi ro "jailbreak" bằng System Prompt chặt chẽ và giới hạn hạn mức sử dụng hàng ngày để ngăn chặn lạm dụng.
- **Data Flywheel:** Sử dụng log hội thoại và log sửa lỗi để liên tục cập nhật bộ hướng dẫn sư phạm, giúp gợi ý ngày càng sát thực tế và dễ hiểu hơn.
