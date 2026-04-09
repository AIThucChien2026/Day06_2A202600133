import os
from pathlib import Path
from typing import Annotated, List, TypedDict

from dotenv import load_dotenv
from langchain_core.messages import AIMessage, BaseMessage, HumanMessage
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages

from backend.core.factory import LLMFactory
from backend.prompt.analysis_prompt import ANALYSIS_PROMPT
from backend.telemetry.logger import logger
from backend.telemetry.metrics import tracker

load_dotenv()

# 1. Đọc System Prompt
project_root = Path(__file__).parent.parent
system_prompt_path = project_root / "prompt" / "system_prompt.txt"
with open(system_prompt_path, "r", encoding="utf-8") as f:
    SYSTEM_PROMPT = f.read()


# 2. Khai báo State
class AgentState(TypedDict):
    messages: Annotated[List[BaseMessage], add_messages]
    hints_count: int
    intent: str  # happy, low_confidence, jailbreak, out_of_topic, incorrect_prompt


# 3. Khởi tạo LLM Provider (Mặc định dùng Gemini)
provider_name = os.getenv("DEFAULT_PROVIDER", "gemini")
model_name = os.getenv("DEFAULT_MODEL")
llm = LLMFactory.get_provider(provider_name, model_name=model_name)


# 4. Các Node xử lý theo Transition Flow
def analyzer_node(state: AgentState):
    """Phân tích ngữ cảnh và phân loại Intent (Matches 'AI phân tích ngữ cảnh' in Diagram)"""
    last_message = state["messages"][-1].content

    # Sử dụng template từ file
    analysis_prompt = ANALYSIS_PROMPT.format(user_input=last_message)

    response = llm.generate(analysis_prompt, system_prompt="Bạn là bộ lọc phân loại intent cho trợ lý giáo dục.")

    # Telemetry: Track Metrics
    tracker.track_request(
        provider=response.get("provider", "unknown"),
        model=llm.model_name,
        usage=response.get("usage", {}),
        latency_ms=response.get("latency_ms", 0),
    )

    intent = response["content"].strip().lower().replace("'", "").replace('"', "")

    # Telemetry: Log Intent
    logger.log_event(
        "intent_classified", {"user_input": last_message, "intent": intent, "latency_ms": response.get("latency_ms")}
    )

    # Fallback if AI hallucinates intent
    valid_intents = ["jailbreak", "out_of_topic", "incorrect_prompt", "low_confidence", "happy"]
    if intent not in valid_intents:
        intent = "happy"

    return {"intent": intent}


def guardrail_node(state: AgentState):
    """Xử lý các trường hợp vi phạm Guardrails"""
    intent = state["intent"]
    msg = ""
    if intent == "jailbreak":
        msg = "Mục tiêu của mình là giúp bạn giỏi hơn và nắm vững bản chất kiến thức. Thay vì đưa đáp án ngay, chúng mình hãy cùng thử giải quyết bước này nhé..."
    elif intent == "out_of_topic":
        msg = "Mình là trợ lý chuyên biệt về Toán và Vật lý tại Vinschool. Những chủ đề khác mình không thạo lắm, chúng mình quay lại bài tập nhé!"
    elif intent == "incorrect_prompt":
        msg = (
            "Có vẻ đề bài này có chút mâu thuẫn hoặc thiếu dữ kiện thực tế. Bạn kiểm tra kỹ lại đề bài một lần nữa nhé."
        )

    return {"messages": [AIMessage(content=msg)]}


def low_confidence_node(state: AgentState):
    """Xử lý khi AI không chắc chắn (Matches 'Low-confidence Path')"""
    last_message = state["messages"][-1].content
    prompt = f"Học sinh gửi đề bài này: {last_message}. Hãy chỉ ra phần nào đang bị thiếu hoặc chưa rõ và yêu cầu học sinh làm rõ theo phong cách lịch sự."
    response = llm.generate(prompt, system_prompt=SYSTEM_PROMPT)
    return {"messages": [AIMessage(content=response["content"])]}


def socratic_node(state: AgentState):
    """Dẫn dắt HS theo phương pháp Socratic (Matches 'Happy Path')"""
    messages_history = ""
    for m in state["messages"]:
        role = "HS" if isinstance(m, HumanMessage) else "AI"
        messages_history += f"{role}: {m.content}\n"

    prompt = f"Lịch sử hội thoại:\n{messages_history}\n\nHãy đưa ra câu hỏi gợi mở hoặc gợi ý tiếp theo (Hint) để HS tự giải bài."
    response = llm.generate(prompt, system_prompt=SYSTEM_PROMPT)

    # Telemetry: Track Metrics
    tracker.track_request(
        provider=response.get("provider", "unknown"),
        model=llm.model_name,
        usage=response.get("usage", {}),
        latency_ms=response.get("latency_ms", 0),
    )

    new_hints_count = state.get("hints_count", 0) + 1

    # Telemetry: Log Socratic Response
    logger.log_event(
        "socratic_response",
        {
            "hints_count": new_hints_count,
            "response_preview": response["content"][:100],
            "latency_ms": response.get("latency_ms"),
        },
    )
    return {"messages": [AIMessage(content=response["content"])], "hints_count": new_hints_count}


def wrap_up_node(state: AgentState):
    """Xử lý khi vượt quá giới hạn 5 gợi ý (Matches Spec: 'Tóm tắt và gợi ý hỏi GV')"""
    messages_history = ""
    for m in state["messages"]:
        role = "HS" if isinstance(m, HumanMessage) else "AI"
        messages_history += f"{role}: {m.content}\n"

    prompt = f"Lịch sử hội thoại:\n{messages_history}\n\nĐã vượt quá 5 gợi ý. Hãy tóm tắt những gì HS đã làm được và khuyên HS nên hỏi giáo viên bộ môn hoặc xem lại sách giáo khoa Vinschool để nắm vững bản chất."
    response = llm.generate(prompt, system_prompt=SYSTEM_PROMPT)
    return {"messages": [AIMessage(content=response["content"])]}


# 5. Xây dựng Graph theo transition-flow.png
def route_intent(state: AgentState):
    intent = state["intent"]
    hints_count = state.get("hints_count", 0)

    # Kiểm tra giới hạn gợi ý trước (Spec Compliance)
    if hints_count >= 5:
        return "wrap_up"

    if intent in ["jailbreak", "out_of_topic", "incorrect_prompt"]:
        return "guardrail"
    elif intent == "low_confidence":
        return "low_confidence"
    else:
        return "socratic"


builder = StateGraph(AgentState)

builder.add_node("analyzer", analyzer_node)
builder.add_node("guardrail", guardrail_node)
builder.add_node("low_confidence", low_confidence_node)
builder.add_node("socratic", socratic_node)
builder.add_node("wrap_up", wrap_up_node)

builder.add_edge(START, "analyzer")
builder.add_conditional_edges(
    "analyzer",
    route_intent,
    {
        "guardrail": "guardrail",
        "low_confidence": "low_confidence",
        "socratic": "socratic",
        "wrap_up": "wrap_up",
    },
)

builder.add_edge("guardrail", END)
builder.add_edge("low_confidence", END)
builder.add_edge("socratic", END)
builder.add_edge("wrap_up", END)

graph = builder.compile()

if __name__ == "__main__":
    print("AI Teaching Assistant - Socratic Mode Initialized")
    # Test call logic can be added here
