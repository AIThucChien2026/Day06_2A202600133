import os
import sys
from typing import Any, Dict

from dotenv import load_dotenv
from loguru import logger

load_dotenv()


class LoguruLogger:
    """
    Structured logger that leverages Loguru for industry-standard practices.
    """

    def __init__(self, log_dir: str = "logs"):
        if not os.path.exists(log_dir):
            os.makedirs(log_dir)

        log_level = os.getenv("LOG_LEVEL", "INFO")

        logger.remove()
        logger.add(
            sys.stdout,
            level=log_level,
        )
        # File Handler
        log_file = os.path.join(log_dir, "{time:YYYY-MM-DD}.log")
        logger.add(
            log_file,
            level=log_level,
        )

    def log_event(self, event_type: str, data: Dict[str, Any]):
        """Logs a specific event type with its associated data."""
        logger.info({"event": event_type, "data": data})

    def info(self, msg: str):
        logger.info(msg)

    def debug(self, msg: str):
        logger.debug(msg)

    def error(self, msg: str):
        logger.error(msg)

    def exception(self, msg: str):
        logger.exception(msg)


# Global logger instance
logger = LoguruLogger()
