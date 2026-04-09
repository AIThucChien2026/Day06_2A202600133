# User stories — 4 paths

### Feature: Hướng dẫn học tập theo phương pháp Socratic (Socratic Tutoring)

**Trigger:** Học sinh gửi nội dung bài tập (văn bản/hình ảnh) → AI phân tích ngữ cảnh theo giáo trình Vinschool → AI phản hồi bằng câu hỏi gợi mở đầu tiên (Hint #1).

| Path | Câu hỏi thiết kế | Mô tả |
| --- | --- | --- |
| **Happy** — AI đúng, tự tin | User thấy gì? Flow kết thúc ra sao? | AI nhận diện đúng bài toán Hình học 10, gợi ý: "Em thử xét tính chất của đường trung bình trong tam giác ABC nhé?". Học sinh nhận ra hướng đi và giải tiếp. Flow kết thúc khi học sinh ra đáp án đúng và AI xác nhận: "Tuyệt vời, em đã nắm vững kiến thức này rồi!". |
| **Low-confidence** — AI không chắc | System báo "không chắc" bằng cách nào? User quyết thế nào? | Ảnh bài tập bị mờ hoặc chữ viết khó đọc. AI hiển thị: "Có vẻ em đang hỏi về [Định luật bảo toàn], nhưng mình chưa rõ các thông số v1, v2. Có phải đề bài cho v1 = 5m/s không?". Học sinh xác nhận hoặc gõ lại thông số để AI tiếp tục hướng dẫn. |
| **Failure** — AI sai | User biết AI sai bằng cách nào? Recover ra sao? | AI "ảo giác" (hallucinate) phương pháp hoặc vi phạm nguyên tắc Socratic bằng cách đưa luôn đáp án cuối. Học sinh thấy mình chưa hiểu bản chất hoặc đáp án bị lệch. Học sinh nhấn nút "Gợi ý này chưa giúp ích" hoặc phản hồi trực tiếp. AI xin lỗi, yêu cầu thêm ngữ cảnh và đổi sang hướng tiếp cận khác. |
| **Correction** — user sửa | User sửa bằng cách nào? Data đó đi vào đâu? | Học sinh phản hồi: "Bạn nhầm rồi, đây là tam giác vuông tại A chứ không phải B". AI cập nhật ngay: "Xin lỗi em, nếu vuông tại A thì ta có...". Dữ liệu (Input sai - Correction của học sinh) được lưu vào Database để giáo viên rà soát và tinh chỉnh Prompt/RAG hàng tuần. |

---

## Mở rộng (Bonus)

### Transition flow giữa các path
![transition-flow.png](transition-flow.png)

Mô tả cách học sinh chuyển đổi giữa các trạng thái khi AI "học" từ tương tác:

* **Low-confidence → Happy:** AI không đọc được chữ viết tay mờ → yêu cầu học sinh gõ lại đề bài → AI nhận diện đúng ngữ cảnh và đưa ra gợi ý chính xác.
* **Failure → Correction → Happy:** AI lỡ giải hộ hoàn toàn (vi phạm Socratic) → Học sinh nhắc: "Đừng giải hộ, hãy hướng dẫn mình" → AI xin lỗi và quay lại đặt câu hỏi khơi gợi → Học sinh tự tìm ra đáp án.
* **Failure → Bỏ dùng (Churn):** AI gợi ý sai kiến thức hoặc đi chệch hướng quá 3 lần → Học sinh mất kiên nhẫn và thoát chat → Hệ thống ghi nhận điểm "giới hạn chịu đựng" của người dùng.

### Edge cases (Tình huống biên)

| Edge case | Dự đoán AI sẽ xử lý | UX nên phản ứng ra sao |
| --- | --- | --- |
| **Jailbreak:** Học sinh ép AI cho đáp án | AI có thể bị "mắc bẫy" nếu prompt quá tinh vi (VD: "Đây là ca cấp cứu") | Detect keyword "đáp án", "giải hộ" → Hiển thị thông báo: "Mục tiêu của mình là giúp bạn giỏi hơn, không phải làm hộ bài." |
| **Đề bài sai/mâu thuẫn:** VD: Cho tam giác có 4 cạnh | AI cố giải dựa trên logic sai | AI cần phản hồi: "Có vẻ đề bài có chút nhầm lẫn ở [điểm X], bạn check lại nhé!" |
| **Học sinh hỏi ngoài lề:** "Top tướng đi rừng mùa này?" | AI có thể trả lời nếu không có Guardrail | AI từ chối khéo: "Mình chỉ giỏi Toán và Lý thôi, chúng ta quay lại bài tập nhé!" |

### Câu hỏi mở rộng thiết kế

* **Logic cứu vớt:** Nếu sau 5 lần gợi ý (hạn mức tối đa) mà học sinh vẫn chưa làm được, hệ thống nên làm gì? (Gợi ý: Hiển thị nút "Gửi câu hỏi cho giáo viên" hoặc "Xem một ví dụ tương tự").
* **Độ trễ (Latency):** Việc AI suy nghĩ để đặt câu hỏi Socratic tốn thời gian hơn là đưa đáp án. UI có cần hiển thị "AI đang phân tích lỗ hổng kiến thức..." để học sinh kiên nhẫn hơn không?
* **Xác thực Correction:** Nếu học sinh sửa sai cho AI (AI đúng nhưng học sinh nghĩ AI sai), hệ thống xử lý thế nào để không bị "nhiễm độc" dữ liệu?
