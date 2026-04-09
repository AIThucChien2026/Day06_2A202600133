# Feedback — Demo round Day 6

**Người chấm:** Hào (2A202600133) — Nhom24-403

---

## Nhom12-403 — Chatbot tra cứu thông tin Vinschool

| Tiêu chí | Điểm (1-5) |
|----------|-----------|
| Problem-solution fit | 5 |
| AI product thinking | 4 |
| Demo quality | 4 |

**Điều làm tốt:** Ý tưởng giải quyết nhu cầu thực tế — học sinh và phụ huynh cần tra cứu nhanh thông tin trường học (lịch học, thông báo, quy chế...) mà không cần lục tìm trên website. Giao diện chatbot hoạt động ổn định, demo trả lời được các câu hỏi cơ bản.

**Gợi ý cải thiện:** Hệ thống sử dụng Rule-based với data dạng JSON — đây thực chất là tra cứu dữ liệu có cấu trúc, chưa thể hiện rõ vai trò của AI. Câu hỏi cần đặt ra là: **tại sao cần AI thay vì một trang FAQ hoặc search bar thông thường?** Nhóm nên cân nhắc: (1) Dùng AI để hiểu câu hỏi tự nhiên phức tạp mà rule-based không xử lý được (VD: "Tuần sau con tôi có thi gì không?"), hoặc (2) Dùng AI để tổng hợp thông tin từ nhiều nguồn thành câu trả lời mạch lạc. Nếu không, sản phẩm sẽ bị giới hạn ở mức "chatbot FAQ" thay vì "AI product". (3) sử dụng JSON schema để bảo vệ system prompt khỏi jailbreak

---

## Nhom02-403 — Agent tóm tắt nội dung bài học từ Video

| Tiêu chí | Điểm (1-5) |
|----------|-----------|
| Problem-solution fit | 5 |
| AI product thinking | 4 |
| Demo quality | 5 |

**Điều làm tốt:** Ý tưởng rất hay và có tính ứng dụng cao — học sinh đưa video bài giảng lên, AI có thể tóm tắt nội dung, cho phép hỏi "đang xem gì", "đoạn nào nói về chủ đề X", và tổng hợp kiến thức từ video. Đây là bài toán Augmentation rõ ràng: AI hỗ trợ học sinh tiếp thu bài giảng hiệu quả hơn thay vì xem lại toàn bộ video. Demo chạy được flow chính — upload video → AI xử lý → chatbot trả lời câu hỏi liên quan nội dung video. Interaction model (hỏi đáp về video đang xem) rất tự nhiên và gần với thói quen sử dụng của học sinh.

**Gợi ý cải thiện:** Cần làm rõ hơn phần Trust — khi AI tóm tắt sai hoặc bỏ sót nội dung quan trọng trong video, học sinh làm sao biết? Nên có cơ chế trích dẫn timestamp cụ thể (VD: "Nội dung này ở phút 3:20 - 4:15") để học sinh có thể verify lại. Ngoài ra, cần đề cập đến latency và cost — xử lý video dài (30-45 phút bài giảng) sẽ tốn thời gian và chi phí API đáng kể, nên có ước lượng cụ thể trong ROI.

---

## Nhom28-403 — Chatbot hỗ trợ phụ huynh Vinschool

| Tiêu chí | Điểm (1-5) |
|----------|-----------|
| Problem-solution fit | 5 |
| AI product thinking | 4 |
| Demo quality | 4 |

**Điều làm tốt:** Problem rất rõ và sát nhu cầu thực tế của phụ huynh Vinschool — cần nắm nhanh thông tin về con em mình: thực đơn món ăn tại trường, học phí, tình trạng học tập, điểm số, lịch sự kiện... mà không cần gọi điện hoặc chờ email từ nhà trường. Đối tượng user (phụ huynh) được xác định cụ thể, pain point thực sự tồn tại và chưa được giải quyết tốt.

**Gợi ý cải thiện:** Cần phân tích kỹ hơn phần **Trust và Privacy** — đây là dữ liệu nhạy cảm về học sinh (điểm số, tình trạng học tập). Ai được phép hỏi thông tin của ai? Làm sao xác thực đúng phụ huynh của đúng học sinh? Nếu AI trả lời sai điểm hoặc sai tình trạng học tập thì hậu quả rất nghiêm trọng (phụ huynh hiểu lầm → phản ứng tiêu cực với con). Failure mode về bảo mật dữ liệu cá nhân cần được ưu tiên hàng đầu. Ngoài ra, phần AI product thinking nên làm rõ: đâu là phần AI xử lý (tổng hợp, phân tích xu hướng học tập) và đâu là phần chỉ cần truy vấn database đơn thuần.

---

## Nhom71-403 — AI Research: Tóm tắt bài báo & Tìm kiếm tài liệu

| Tiêu chí | Điểm (1-5) |
|----------|-----------|
| Problem-solution fit | 4 |
| AI product thinking5| 4 |
| Demo quality | 4 |

**Điều làm tốt:** Ý tưởng gần giống Google NotebookLM — cho phép upload bài báo/tài liệu, AI tóm tắt nội dung và tìm kiếm tài liệu liên quan dựa trên câu hỏi của người dùng. Problem-solution fit tốt: sinh viên và nghiên cứu sinh cần đọc lượng lớn tài liệu, AI giúp tiết kiệm thời gian sàng lọc và tổng hợp. Demo chạy được flow chính và trả lời câu hỏi dựa trên nội dung tài liệu đã upload. AI product thinking khá tốt — nhóm xác định rõ đây là Augmentation: AI tóm tắt và gợi ý, người dùng tự đánh giá và quyết định đọc sâu phần nào.

**Gợi ý cải thiện:** Cần phân biệt rõ hơn sản phẩm của nhóm khác gì so với NotebookLM hoặc ChatPDF đã có trên thị trường — đâu là **unique value proposition**? Nếu chỉ là "upload tài liệu + hỏi đáp" thì chưa đủ khác biệt. Nên tập trung vào niche cụ thể (VD: tài liệu tiếng Việt, bài báo khoa học theo ngành) để tạo lợi thế. Ngoài ra, failure mode quan trọng nhất cần đề cập: AI tóm tắt bỏ sót thông tin quan trọng hoặc "hallucinate" nội dung không có trong tài liệu gốc — cơ chế trích dẫn nguồn (citation) cần được thiết kế rõ ràng.
