import mimetypes
import uuid
from pathlib import Path
from fastapi import HTTPException, UploadFile, status
from sqlalchemy.orm import Session
from .config import MAX_UPLOAD_BYTES, PUBLIC_BASE_URL
from .models import UploadedMediaModel

ALLOWED_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif"}
EXT_TO_MIME = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".gif": "image/gif",
}
ALLOWED_CONTENT_TYPES = set(EXT_TO_MIME.values())


async def save_uploaded_image(
    file: UploadFile,
    db: Session,
    subfolder: str = "slots",
    request_base_url: str | None = None,
) -> str:
    ext = Path(file.filename or "").suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported image format. Allowed: PNG, JPG, JPEG, WEBP, SVG, GIF.",
        )

    detected_mime = (file.content_type or mimetypes.guess_type(file.filename or "")[0] or EXT_TO_MIME[ext]).lower()
    if detected_mime not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid image MIME type.",
        )

    content = await file.read()
    if len(content) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty.",
        )
    if len(content) > MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="Image must be 10 MB or smaller.",
        )

    media_id = f"{subfolder}-{uuid.uuid4().hex}"
    media = UploadedMediaModel(
        id=media_id,
        filename=(file.filename or f"{media_id}{ext}")[:255],
        content_type=detected_mime,
        data=content,
    )
    db.add(media)
    db.flush()

    origin = PUBLIC_BASE_URL
    if (not origin or "localhost" in origin or "127.0.0.1" in origin) and request_base_url:
        origin = request_base_url.rstrip("/")
    return f"{origin}/api/media/{media_id}"


def delete_local_upload(url: str | None, db: Session | None = None) -> None:
    if not url or db is None or "/api/media/" not in url:
        return
    try:
        media_id = url.split("/api/media/", 1)[1].split("?", 1)[0].strip("/")
        if not media_id:
            return
        row = db.get(UploadedMediaModel, media_id)
        if row is not None:
            db.delete(row)
    except Exception:
        pass
