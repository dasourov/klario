from contextlib import asynccontextmanager
from fastapi import FastAPI
from app.core.logging import logger, setup_logging


@asynccontextmanager
async def lifespan(app: FastAPI):
    setup_logging()
    logger.info("Starting up Klario Backend application...")
    yield
    logger.info("Shutting down Klario Backend application...")
