import logging

def setup_logging():
    logging.basicConfig(
        level=logging.INFO,
        format="[%(asctime)s] [%(levelname)s] [%(name)s]: %(message)s"
    )
    return logging.getLogger("agla_step_ai")

logger = setup_logging()
