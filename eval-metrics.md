# Eval metrics + threshold

Dưới đây là các chỉ số đánh giá chất lượng cho hệ thống **AI Teaching Assistant (Socratic Method)**.

## Precision hay recall?

☑ **Precision** — Trong giáo dục, tính chính xác của kiến thức là quan trọng nhất. 
☐ Recall — Tìm được hết mọi câu trả lời.

**Tại sao?** Thà AI nói "Mình chưa chắc chắn về phần kiến thức này" (False Negative) còn hơn là đưa ra một hướng dẫn sai lệch hoặc thông tin thiếu chính xác (False Positive). Kiến thức sai sẽ dẫn đến việc học sinh hiểu sai bản chất và ảnh hưởng trực tiếp đến kết quả thi cử.

**Nếu sai ngược lại thì sao?** Nếu ưu tiên Recall, AI sẽ cố gắng trả lời mọi câu hỏi bằng mọi giá, dẫn đến nguy cơ cao bị "ảo giác" (hallucination) hoặc vi phạm nguyên tắc Socratic (đưa luôn đáp án để làm hài lòng học sinh), làm mất đi giá trị cốt lõi của sản phẩm.

---

## Metrics table

| Metric | Threshold | Red flag (dừng khi) |
|--------|-----------|---------------------|
| **Accuracy (Độ chính xác kiến thức)** | ≥ 95% | < 85% trong 100 session liên tiếp |
| **Socratic Compliance (Tuân thủ phương pháp)** | ≥ 90% | < 80% (AI đưa đáp án trực tiếp > 20% số ca) |
| **Completion Rate (Tỉ lệ tự giải thành công)** | ≥ 70% | < 50% (Học sinh bỏ ngang vì gợi ý quá khó) |
| **Response Latency (Độ trễ phản hồi)** | < 3s | > 7s (Ảnh hưởng tiêu cực đến luồng tư duy) |

---

## Mở rộng (Bonus)

### User-facing metrics vs internal metrics

| Metric | User thấy? | Dùng để làm gì |
|--------|-----------|-----------------|
| **Số gợi ý còn lại (Hints left)** | ☑ Có | Hiển thị "Bạn còn [x] gợi ý cho bài tập này" để HS cân nhắc. |
| **Confidence score** | ☐ Không | Nếu thấp, hệ thống tự kích hoạt Low-confidence Path (hỏi lại). |
| **Teacher Review Score** | ☐ Không | Giáo viên chấm điểm ngẫu nhiên 5% session để đảm bảo chất lượng. |

### Offline eval vs online eval

| Loại | Khi nào | Đo gì | Ví dụ |
|------|---------|-------|-------|
| **Offline** | Trước khi deploy | Gold Standard | Chạy AI trên bộ 100 bài tập mẫu có sẵn lời giải và gợi ý chuẩn của giáo viên. |
| **Online** | Sau khi deploy | Sự hài lòng | Đo tỉ lệ học sinh click "Hữu ích" và tỉ lệ quay lại sử dụng (Retention). |

### Câu hỏi mở rộng

*   **Metric nào đo được sớm nhất?** Response Latency và Socratic Compliance (có thể kiểm tra tự động qua logs ngay ngày đầu).
*   **Chỉ chọn 1 metric duy nhất?** Chọn **Socratic Success Rate** (Tỉ lệ học sinh đưa ra đáp án đúng sau khi nhận gợi ý). Metric này đo lường cả tính chính xác lẫn tính hữu dụng của phương pháp Socratic.
*   **Metric có bị "game" được không?** Có. *Socratic Compliance* có thể đạt 100% nếu AI chỉ toàn đặt câu hỏi chung chung (VD: "Em nghĩ sao?"). Vì vậy, cần kiểm soát chéo với *Completion Rate* để đảm bảo gợi ý thực sự có giá trị dẫn dắt.
