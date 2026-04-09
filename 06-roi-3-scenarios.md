# Phần 5: ROI 3 Kịch bản

Ước lượng ROI (Return on Investment) cho hệ thống AI Teaching Assistant (Socratic Chatbot) dành cho học sinh Vinschool. 
*Giá trị quy đổi Benefit:* Một giờ học gia sư ngoài trị giá ~150,000 VNĐ. Mỗi request AI thành công giúp giải quyết một vướng mắc tương đương ~5 phút tương tác gia sư (giá trị quy đổi ~12,500 VNĐ).
*Cost ước tính:* Sử dụng Gemini Flash, trung bình 25 VNĐ/request (do phải nạp thêm ngữ cảnh tài liệu theo môn học/lớp học mỗi phiên) + chi phí vận hành Server.

| | Conservative (Bảo thủ) | Realistic (Thực tế) | Optimistic (Lạc quan) |
|---|-------------|-----------|------------|
| **Assumption** | Thử nghiệm ở 1 khối lớp (VD: Khối 10, chỉ 2 môn Toán/Lý), ~500 học sinh. Mỗi học sinh dùng 2 request/ngày. | Triển khai 1 cơ sở trường (Khối 6-12, đa môn), ~3,000 học sinh. Mỗi học sinh dùng 5 request/ngày. | Triển khai toàn hệ thống Vinschool (Toàn bộ môn/lớp), ~30,000 học sinh. Mỗi học sinh dùng 8 request/ngày. |
| **Cost** | **1,000 requests/ngày.** <br> API Cost: ~25,000 VNĐ. <br> Server/Maintain (RAG DB nhỏ): 250,000 VNĐ. <br> -> **Tổng Cost: ~275,000 VNĐ/ngày** | **15,000 requests/ngày.** <br> API Cost: ~375,000 VNĐ. <br> Server/Maintain (RAG DB trung bình): 600,000 VNĐ. <br> -> **Tổng Cost: ~975,000 VNĐ/ngày** | **240,000 requests/ngày.** <br> API Cost: ~6,000,000 VNĐ. <br> Server/Maintain (RAG DB lớn): 2,000,000 VNĐ. <br> -> **Tổng Cost: ~8,000,000 VNĐ/ngày** |
| **Benefit** | Tiết kiệm giá trị quy đổi tương đương: 1,000 * 12,500 VNĐ = **12,500,000 VNĐ/ngày** | Tiết kiệm giá trị quy đổi: 15,000 * 12,500 = **187,500,000 VNĐ/ngày** | Tiết kiệm giá trị quy đổi: 240,000 * 12,500 = **3,000,000,000 VNĐ/ngày** |
| **Net (Benefit - Cost)** | + 12,225,000 VNĐ/ngày | + 186,525,000 VNĐ/ngày | + 2,992,000,000 VNĐ/ngày |

> *Lưu ý: Mức Benefit này là "giá trị vô hình" quy đổi từ thời gian và chi phí mà học sinh/phụ huynh tiết kiệm được, cộng với việc giảm tải cho giáo viên trên lớp. Thực tế nhà trường không thu tiền trực tiếp từ học sinh cho dịch vụ này, mà nó đóng vai trò tăng tính cạnh tranh và chất lượng dịch vụ giáo dục của Vinschool.*

---

### Kill criteria (Khi nào nên dừng dự án?)

Dự án sẽ bị **dừng hoặc pivot (Kill)** nếu xảy ra một trong các trường hợp sau sau 1 tháng thử nghiệm:
1. **Lỗi chuyên môn cao (Retrieval Failure):** Tỷ lệ học sinh báo cáo "AI gợi ý sai kiến thức hoặc dùng sai sách/sai lớp" vượt quá **5%** tổng số request. (Nguy hiểm tới Trust).
2. **User Retention thấp:** Tỉ lệ học sinh quay lại sử dụng hệ thống (retention rate) sau 2 tuần thấp hơn **20%**. Điều này chứng tỏ AI không thực sự hữu ích hoặc học sinh thấy nản với phương pháp Socratic.
3. **Lạm dụng đáp án:** Hơn 40% hội thoại kết thúc bằng việc AI vô tình "nhả" đáp án trực tiếp do bị jailbreak, làm mất đi giá trị cốt lõi của phương pháp giảng dạy.