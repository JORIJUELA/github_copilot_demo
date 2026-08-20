# github_copilot_demo

This repository contains both:

- A Python FastAPI example in `fastapi_app/`
- A JavaScript/Express version in the project root for the active app

The Node.js app is the current running service for the country API, while the Python version remains available as a reference implementation.

## Python FastAPI project

### Prerequisites

- Python 3.10+
- A virtual environment

### Setup

From the project root:

```bash
cd fastapi_app
python -m venv .venv
.\.venv\Scripts\python -m pip install --upgrade pip
.\.venv\Scripts\python -m pip install -r requirements.txt
```

### Run the Python app

```bash
cd fastapi_app
.\.venv\Scripts\python -m uvicorn main:app --host 127.0.0.1 --port 8000
```

Open:

- http://127.0.0.1:8000/
- http://127.0.0.1:8000/countries

### Stop the Python app

In the terminal where the server is running, press:

```bash
Ctrl + C
```

If needed, you can also stop Python processes from PowerShell:

```powershell
Get-CimInstance Win32_Process | Where-Object { $_.Name -match 'python|uvicorn' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
```

## Node.js project

### Prerequisites

- Node.js LTS
- npm

### Setup

From the project root:

```bash
npm install
```

### Run the Node.js app

```bash
npm start
```

The app runs on:

- http://127.0.0.1:8000/
- http://127.0.0.1:8000/countries

### Stop the Node.js app

In the terminal where the server is running, press:

```bash
Ctrl + C
```

If needed, you can stop the app process with:

```powershell
Get-CimInstance Win32_Process | Where-Object { $_.Name -match 'node' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
```

## Repository notes

- The FastAPI app is in `fastapi_app/main.py`
- The JavaScript app is in `server.js`
- The project root now includes a Node.js `package.json` and `server.js`
- Dependencies should not be committed; `node_modules/` and virtual environments are ignored via `.gitignore`