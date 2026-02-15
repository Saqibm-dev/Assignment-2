"""Configuration and environment variables for the CRM backend."""

import os
from dotenv import load_dotenv

load_dotenv()

# Database
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://user:password@localhost/hcp_crm"
)

# Groq API
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
GROQ_MODEL = "gemma2-9b-it"

# Backend Config
DEBUG = os.getenv("DEBUG", "true").lower() == "true"
PORT = int(os.getenv("PORT", 8000))
HOST = os.getenv("HOST", "0.0.0.0")

# Feature Flags
USE_LLM = True
LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO")
