# Phần 5: ROI 3 Kịch bản

Ước lượng ROI (Return on Investment) cho hệ thống AI Teaching Assistant (Socratic Chatbot) dành cho học sinh Vinschool. 
*Giá trị quy đổi Benefit:* Một giờ học gia sư ngoài trị giá ~150,000 VNĐ. Mỗi request AI thành công giúp giải quyết một vướng mắc tương đương ~5 phút tương tác gia sư (giá trị quy đổi ~12,500 VNĐ).
*Cost ước tính:* Sử dụng Gemini Flash (tối ưu chi phí), trung bình 20 VNĐ/request (bao gồm cả input/output tokens) + chi phí vận hành Server.

| | Conservative (Bảo thủ) | Realistic (Thực tế) | Optimistic (Lạc quan) |
|---|-------------|-----------|------------|
| **Assumption** | Thử nghiệm ở 1 khối lớp (VD: Khối 10), ~500 học sinh. Mỗi học sinh dùng 2 request/ngày. | Triển khai 1 cơ sở trường, ~3,000 học sinh. Mỗi học sinh dùng 5 request/ngày. | Triển khai toàn hệ thống Vinschool, ~30,000 học sinh. Mỗi học sinh dùng 8 request/ngày. |
| **Cost** | **1,000 requests/ngày.** <br> API Cost: ~20,000 VNĐ. <br> Server/Maintain: 200,000 VNĐ. <br> -> **Tổng Cost: ~220,000 VNĐ/ngày** | **15,000 requests/ngày.** <br> API Cost: ~300,000 VNĐ. <br> Server/Maintain: 500,000 VNĐ. <br> -> **Tổng Cost: ~800,000 VNĐ/ngày** | **240,000 requests/ngày.** <br> API Cost: ~4,800,000 VNĐ. <br> Server/Maintain: 1,500,000 VNĐ. <br> -> **Tổng Cost: ~6,300,000 VNĐ/ngày** |
| **Benefit** | Tiết kiệm giá trị quy đổi tương đương: 1,000 * 12,500 VNĐ = **12,500,000 VNĐ/ngày** | Tiết kiệm giá trị quy đổi: 15,000 * 12,500 = **187,500,000 VNĐ/ngày** | Tiết kiệm giá trị quy đổi: 240,000 * 12,500 = **3,000,000,000 VNĐ/ngày** |
| **Net (Benefit - Cost)** | + 12,280,000 VNĐ/ngày | + 186,700,000 VNĐ/ngày | + 2,993,700,000 VNĐ/ngày |

> *Lưu ý: Mức Benefit này là "giá trị vô hình" quy đổi từ thời gian và chi phí mà học sinh/phụ huynh tiết kiệm được, cộng với việc giảm tải cho giáo viên trên lớp. Thực tế nhà trường không thu tiền trực tiếp từ học sinh cho dịch vụ này, mà nó đóng vai trò tăng tính cạnh tranh và chất lượng dịch vụ giáo dục của Vinschool.*

---

### Kill criteria (Khi nào nên dừng dự án?)

Dự án sẽ bị **dừng hoặc pivot (Kill)** nếu xảy ra một trong các trường hợp sau sau 1 tháng thử nghiệm:
1. **Lỗi chuyên môn cao:** Tỷ lệ học sinh báo cáo "AI gợi ý sai kiến thức Toán/Lý" vượt quá **5%** tổng số request. (Nguy hiểm tới Trust).
2. **User Retention thấp:** Tỉ lệ học sinh quay lại sử dụng hệ thống (retention rate) sau 2 tuần thấp hơn **20%**. Điều này chứng tỏ AI không thực sự hữu ích hoặc học sinh thấy nản với phương pháp Socratic.
3. **Lạm dụng đáp án:** Hơn 40% hội thoại kết thúc bằng việc AI vô tình "nhả" đáp án trực tiếp do bị jailbreak, làm mất đi giá trị cốt lõi của phương pháp giảng dạy.