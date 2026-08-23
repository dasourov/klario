# Klario FastAPI Backend

High-performance modular FastAPI backend for Klario Document Navigator.

## Features
- **FastAPI** with async execution and Pydantic v2 validation.
- **SQLAlchemy 2.0 (Async)** with PostgreSQL & `pgvector`.
- **Alembic** database migrations.
- **JWT & Password Security** authentication pipeline.
- **RAG & Document Intelligence**: Vector search, OCR, entity recognition, and LLM integrations.
- **Background Workers**: Async queue processing for document ingestion and notifications.

## Getting Started

### Local Development

1. Create a virtual environment and install dependencies:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   pip install -e .[dev]
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

3. Start PostgreSQL and Redis via Docker Compose:
   ```bash
   docker-compose up -d db redis
   ```

4. Run Alembic database migrations:
   ```bash
   alembic upgrade head
   ```

5. Launch the FastAPI development server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

Swagger documentation will be available at: `http://localhost:8000/docs`.
