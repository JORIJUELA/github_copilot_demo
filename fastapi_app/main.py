from fastapi import FastAPI
from typing import List, Dict

app = FastAPI(title="Countries API")

COUNTRIES = [
    {"code": "US", "name": "United States"},
    {"code": "CA", "name": "Canada"},
    {"code": "GB", "name": "United Kingdom"},
    {"code": "FR", "name": "France"},
    {"code": "DE", "name": "Germany"},
    {"code": "JP", "name": "Japan"},
    {"code": "AU", "name": "Australia"},
]


@app.get("/countries", response_model=List[Dict[str, str]])
def list_countries():
    """Return the list of countries."""
    return COUNTRIES


@app.get("/")
def read_root():
    return {"message": "Countries API. Visit /countries"}
