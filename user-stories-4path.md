# User stories — 4 paths

### Feature: Hướng dẫn học tập theo phương pháp Socratic (Socratic Tutoring)

**Trigger:** Học sinh gửi nội dung bài tập (văn bản/hình ảnh) → AI phân tích ngữ cảnh theo giáo trình Vinschool → AI phản hồi bằng câu hỏi gợi mở đầu tiên (Hint #1).

| Path | Câu hỏi thiết kế | Mô tả |
|------|-------------------|-------|
| **Happy** — AI đúng, tự tin | User thấy gì? Flow kết thúc ra sao? | AI nhận diện đúng bài toán Hình học 10, gợi ý: "Em thử xét tính chất của đường trung bình trong tam giác ABC nhé?". Học sinh nhận ra hướng đi và giải tiếp. Flow kết thúc khi học sinh ra đáp án đúng và AI xác nhận: "Tuyệt vời, em đã nắm vững kiến thức này rồi!". |
| **Low-confidence** — AI không chắc | System báo "không chắc" bằng cách nào? User quyết thế nào? | Ảnh bài tập bị mờ hoặc chữ viết khó đọc. AI hiển thị: "Có vẻ em đang hỏi về [Định luật bảo toàn], nhưng mình chưa rõ các thông số v1, v2. Có phải đề bài cho v1 = 5m/s không?". Học sinh xác nhận hoặc gõ lại thông số để AI tiếp tục hướng dẫn. |
| **Failure** — AI sai | User biết AI sai bằng cách nào? Recover ra sao? | AI "ảo giác" (hallucinate) phương pháp hoặc vi phạm nguyên tắc Socratic bằng cách đưa luôn đáp án cuối. Học sinh thấy mình chưa hiểu bản chất hoặc đáp án bị lệch. Học sinh nhấn nút "Gợi ý này chưa giúp ích" hoặc phản hồi trực tiếp. AI xin lỗi, yêu cầu thêm ngữ cảnh và đổi sang hướng tiếp cận khác. |
| **Correction** — user sửa | User sửa bằng cách nào? Data đó đi vào đâu? | Học sinh phản hồi: "Bạn nhầm rồi, đây là tam giác vuông tại A chứ không phải B". AI cập nhật ngay: "Xin lỗi em, nếu vuông tại A thì ta có...". Dữ liệu (Input sai - Correction của học sinh) được lưu vào Database để giáo viên rà soát và tinh chỉnh Prompt/RAG hàng tuần. |
