import sys
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')
sys.path.insert(0, str(ROOT_DIR / 'aaroh'))

from app import app as aaroh_app  # noqa: E402

# The unchanged Aaroh app (/voice, /health, /ready, static UI) is served under the /api ingress prefix.
app = FastAPI()
app.mount('/api', aaroh_app)

