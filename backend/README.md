Backend (FastAPI) for AI-First CRM — HCP Log Interaction

Quick start

1. Create a Python virtualenv and activate it:

```bash
python3 -m venv venv
source venv/bin/activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Run the app:

```bash
uvicorn app:app --reload --port 8000
```

Notes
- Endpoints are basic stubs for `Log Interaction` and `Edit Interaction`.
- LangGraph/LLM integration points are marked in `app.py`.
- Configure your Postgres connection and migrations before production use.
