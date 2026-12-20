import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")
load_dotenv(BASE_DIR.parent / ".env")


def normalize_database_url(url: str) -> str:
    cleaned = url.strip().strip("'\"")
    if cleaned.startswith("postgres://"):
        return cleaned.replace("postgres://", "postgresql+psycopg://", 1)
    if cleaned.startswith("postgresql://") and "+psycopg" not in cleaned:
        return cleaned.replace("postgresql://", "postgresql+psycopg://", 1)
    return cleaned


raw_db_url = (
    os.getenv("DATABASE_URL", "")
    or os.getenv("POSTGRES_URL", "")
    or os.getenv("NEON_DATABASE_URL", "")
).strip()
if not raw_db_url:
    similar_keys = sorted(
        k for k in os.environ if any(tok in k.upper() for tok in ("DATA", "DB", "PG", "POSTGRES", "NEON"))
    )
    raise RuntimeError(
        "DATABASE_URL is not set in environment variables "
        f"(or backend/.env). Matching keys found: {similar_keys}. "
        "Add DATABASE_URL under Render -> Service -> Environment -> Environment Variables and click Save Changes."
    )

DATABASE_URL = normalize_database_url(raw_db_url)
if not DATABASE_URL.startswith("postgresql"):
    raise RuntimeError(
        "DATABASE_URL must be a PostgreSQL connection string (postgresql://...)."
    )

raw_unpooled_url = os.getenv("DATABASE_URL_UNPOOLED", "").strip()
DATABASE_URL_UNPOOLED = (
    normalize_database_url(raw_unpooled_url) if raw_unpooled_url else DATABASE_URL
)

JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "dev-only-secret-change-in-production-9f8e7d6c5b4a")
JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
JWT_EXPIRE_MINUTES = int(os.getenv("JWT_EXPIRE_MINUTES", "720"))

ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "ChangeMe@2026")

ALLOWED_ORIGINS = [
    origin.strip().rstrip("/")
    for origin in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000",
    ).split(",")
    if origin.strip()
]

PUBLIC_BASE_URL = os.getenv("PUBLIC_BASE_URL", "http://localhost:8000").rstrip("/")
UPLOAD_DIR = BASE_DIR / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
MAX_UPLOAD_BYTES = 10 * 1024 * 1024  # 10 MB per separate image

SMTP_HOST = os.getenv("SMTP_HOST", "").strip()
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "").strip()
SMTP_PASS = os.getenv("SMTP_PASS", "").strip()
NOTIFY_EMAIL = os.getenv("NOTIFY_EMAIL", "hello@mayursawant.design").strip()
