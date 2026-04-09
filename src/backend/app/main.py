from backend.agent.agent import graph
from backend.telemetry.logger import logger
from backend.telemetry.metrics import tracker


def chat():
    logger.info("Chat session started")
    logger.info("=" * 50)
    logger.info("🎓 AI TEACHING ASSISTANT (VINSCHOOL)")
    logger.info("Gia sư Socratic 24/7 của bạn.")
    logger.info("Gõ 'exit' để thoát.")
    logger.info("=" * 50)

    state = {"messages": [], "hints_count": 0, "intent": ""}

    while True:
        try:
            user_input = input("\n👤 Học sinh: ").strip()
            if user_input.lower() in ["exit", "quit", "thoát"]:
                logger.info("Chat session ended by user")

                # Show Metrics Summary
                summary = tracker.get_session_summary()
                logger.info("=" * 50)
                logger.info("📊 TÓM TẮT PHIÊN HỌC (SESSION SUMMARY)")
                logger.info(f"- Tổng số yêu cầu: {summary['total_requests']}")
                logger.info(f"- Tổng số Token: {summary['total_tokens']}")
                logger.info(f"- Chi phí ước tính: ${summary['total_cost_usd']}")
                logger.info(f"- Độ trễ trung bình: {summary['avg_latency_ms']}ms")
                logger.info("=" * 50)

                logger.info("👋 Tạm biệt! Hẹn gặp lại bạn vào buổi học tới.")
                break

            if not user_input:
                continue

            # Invoke the graph
            state["messages"].append(("human", user_input))

            result = graph.invoke(state)

            # Update local state
            state["messages"] = result["messages"]
            state["hints_count"] = result.get("hints_count", state["hints_count"])

            last_msg = result["messages"][-1]
            logger.info(f"🤖 Trợ lý (Hints: {state['hints_count']}/5): {last_msg.content}")

        except KeyboardInterrupt:
            logger.info("Chat session interrupted")
            break
        except Exception as e:
            logger.exception(f"System error during chat: {e}")
            logger.error(f"❌ Lỗi hệ thống: {e}")


if __name__ == "__main__":
    chat()
