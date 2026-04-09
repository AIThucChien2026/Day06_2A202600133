# SPEC Draft: AI Teaching Assistant (24/7)

**Nhóm:** Nhom01-403 | **Track:** Vinschool (Education)

---

## 1. Problem Statement

Học sinh sau giờ học thường gặp rào cản khi đối mặt với các khái niệm phức tạp hoặc bài tập về nhà. Việc không thể liên hệ giảng viên ngay lập tức (do ngoài giờ hành chính hoặc giáo viên bận) gây ra sự ngắt quãng trong luồng tư duy, dẫn đến tâm lý nản lòng và tích tụ lỗ hổng kiến thức.

**Thực trạng cụ thể:**

- **Giới hạn thời gian:** Giáo viên chỉ khả dụng trong giờ hành chính (~8 tiếng/ngày); học sinh thường ôn bài và làm bài tập vào buổi tối / cuối tuần.
- **Tỉ lệ phản hồi chậm:** Câu hỏi gửi qua email hoặc nhóm lớp có thể mất 12–24 giờ để được giải đáp.
- **Hệ quả:** Lỗ hổng kiến thức tích tụ theo thời gian → giảm hứng thú học tập → ảnh hưởng kết quả học lâu dài.

**Insight:** AI có thể đóng vai trò **trợ giảng 24/7** — không thay thế giáo viên, mà lấp đầy khoảng trống thời gian giáo viên không khả dụng, giúp học sinh duy trì luồng tư duy liên tục.

---

## 2. Canvas draft

| | Value | Trust | Feasibility |
|---|-------|-------|-------------|
| **Câu hỏi guide** | User nào? Pain gì? AI giải quyết gì mà cách hiện tại không giải được? | Khi AI sai thì user bị ảnh hưởng thế nào? User biết AI sai bằng cách nào? User sửa bằng cách nào? | Cost bao nhiêu/request? Latency bao lâu? Risk chính là gì? |
| **Trả lời** | **User:** Học sinh Vinschool. <br> **Pain:** Thiếu hỗ trợ cá nhân hóa 24/7 khi làm bài tập về nhà; các lời giải có sẵn thường chỉ đưa đáp án mà không giải thích tư duy. <br> **AI giải quyết:** **Học sinh sẽ chọn Môn học và Khối lớp trước khi bắt đầu phiên chat.** AI sẽ nạp tài liệu giáo trình chuẩn của môn/lớp đó làm căn cứ. Sau đó, đóng vai trò người dẫn dắt (Socratic method), gợi ý từng bước để học sinh tự tìm ra lời giải dựa trên đúng chương trình học đã chọn. | **Ảnh hưởng:** Học sinh hiểu sai bản chất kiến thức, dẫn đến kết quả thi cử kém. <br> **Nhận biết:** AI trích dẫn nguồn từ giáo trình; học sinh phát hiện các bước giải logic bị mâu thuẫn hoặc kết quả cuối không khớp. <br> **Cách sửa:** User phản hồi trực tiếp: "Bước này chưa hiểu" hoặc "Hình như bạn nhầm công thức X" để AI rà soát và hiệu chỉnh lại theo đúng tài liệu môn/lớp đã chọn. | **Cost:** Khoảng 200 - 1.000 VNĐ/request (tối ưu qua model nhỏ hoặc RAG). <br> **Latency:** < 2 giây (sử dụng streaming response). <br> **Risk:** AI ảo giác (hallucination) về mặt toán học, sử dụng kiến thức ngoài chương trình lớp đã chọn, hoặc bị học sinh "jailbreak" để lừa lấy đáp án. |

---

☐ Automation — AI làm thay, user không can thiệp
☑ **Augmentation — AI gợi ý, user quyết định cuối cùng**

**Justify:** Với mục đích rèn luyện tư duy, AI chỉ nên cung cấp kiến thức và hướng dẫn để học sinh tự xây dựng lời giải.

---

| # | Câu hỏi | Trả lời |
|---|---------|---------|
| 1 | User correction đi vào đâu? | Lưu vào Database dưới dạng cặp (Subject/Grade - Context - Error - Correction) để fine-tune logic sư phạm cho model. |
| 2 | Product thu signal gì để biết tốt lên hay tệ đi? | **Tốt lên:** Học sinh tự đưa ra đáp án đúng sau gợi ý. <br> **Tệ đi:** Học sinh yêu cầu đáp án trực tiếp nhiều lần hoặc bỏ ngang hội thoại khi chưa xong bài. |
| 3 | Data thuộc loại nào? | ☑ **Domain-specific** (Giáo trình Vinschool theo từng môn/lớp) · ☑ **Human-judgment** (Đánh giá từ giáo viên/người có chuyên môn). |

**Có marginal value không?**
Có. Dữ liệu về hành vi học tập, các lỗi sai logic phổ biến và cách diễn đạt của học sinh theo chương trình Vinschool là tài sản độc nhất. Các General LLMs không có ngữ cảnh phân loại theo lớp/môn chi tiết này, giúp hệ thống có lợi thế về độ sâu sư phạm và sự phù hợp với thực tế giảng dạy tại Việt Nam.

---

## 3. Hướng đi chính

- **Prototype:** Xây chatbot web đơn giản cho 2 môn ưu tiên (Toán, Vật lý). **Bước 1: Học sinh chọn Môn và Lớp. Bước 2: AI nạp tài liệu tương ứng làm System Context. Bước 3: Bắt đầu luồng hỏi đáp Socratic,** giới hạn tối đa 5 gợi ý/bài để tránh đưa đáp án trực tiếp.
- **Eval:** Đặt mục tiêu *Top-1 helpfulness* ≥ 80% (qua feedback học sinh) và *teacher acceptance* ≥ 85% trên bộ câu hỏi chuẩn do giáo viên cung cấp. 
- **Main failure mode:** Học sinh cố tình yêu cầu đáp án hoàn chỉnh, hoặc AI lấy nhầm kiến thức của lớp khác để giải (dù đã chọn lớp).

## 4. Phân công

- **Hào:** Hoàn thiện problem statement 
- **Tú:**  Canvas draft + phân tích trust & feasibility
- **Hậu:** Hướng đi chính + failure modes