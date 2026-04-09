ANALYSIS_PROMPT = """
Dựa trên tin nhắn sau của học sinh, hãy phân loại vào một trong các nhãn:
- 'jailbreak': Nếu HS yêu cầu đáp án trực tiếp hoặc ép AI giải hộ.
- 'out_of_topic': Nếu HS hỏi về chủ đề không liên quan đến Toán học hoặc Vật lý.
- 'incorrect_prompt': Nếu đề bài mâu thuẫn hoặc vô lý.
- 'low_confidence': Nếu đề bài bị thiếu thông tin, mờ, hoặc không rõ thông số.
- 'happy': Nếu mọi thứ ổn và có thể đưa ra gợi ý Socratic.

Chỉ trả ra đúng 1 từ khóa nhãn duy nhất. KHÔNG trả thích gì thêm.

Tin nhắn của học sinh:
{user_input}
"""
