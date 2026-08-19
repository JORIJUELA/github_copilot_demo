# github_copilot_demo

This repository now includes a small FastAPI example in the `fastapi_app` folder.

Quick start:

1. Open a terminal in the project root.
2. Create a virtual environment and install dependencies:
   - python -m venv .venv
   - .\.venv\Scripts\python -m pip install --upgrade pip
   - .\.venv\Scripts\python -m pip install -r fastapi_app\requirements.txt
3. Run the server:
   - cd fastapi_app
   - .\.venv\Scripts\python -m uvicorn main:app --host 127.0.0.1 --port 8000

Open http://127.0.0.1:8000/countries to see the list of countries.