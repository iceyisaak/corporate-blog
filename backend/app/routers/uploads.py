import os
import shutil
from datetime import datetime
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from fastapi.responses import JSONResponse

from app.auth import get_current_active_user
from app.models import User

router = APIRouter(prefix="/uploads", tags=["uploads"])

# Configuration
UPLOAD_DIR = "static/uploads"
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB


def validate_file(file: UploadFile) -> None:
    """Validate file type and size."""
    # Check file extension
    filename = file.filename.lower()
    file_ext = os.path.splitext(filename)[1]

    if file_ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid file type. Allowed types: {', '.join(ALLOWED_EXTENSIONS)}",
        )

    # Check file size (we'll check again after reading)
    # Note: For streaming, we'd need a different approach
    # This is a basic check, actual size validation happens when we save


def generate_unique_filename(original_filename: str) -> str:
    """Generate a unique filename with timestamp prefix."""
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    file_ext = os.path.splitext(original_filename)[1].lower()
    # Clean the original filename (remove extension and special chars)
    base_name = os.path.splitext(original_filename)[0]
    base_name = "".join(c for c in base_name if c.isalnum() or c in "-_").strip()
    if not base_name:
        base_name = "image"
    return f"{timestamp}_{base_name}{file_ext}"


@router.post("/image")
async def upload_image(
    file: UploadFile = File(...), current_user: User = Depends(get_current_active_user)
):
    """
    Upload an image file.

    - **file**: Image file (jpg, jpeg, png, webp)
    - Max file size: 5MB
    """
    # Validate file type
    validate_file(file)

    # Ensure upload directory exists
    os.makedirs(UPLOAD_DIR, exist_ok=True)

    # Generate unique filename
    unique_filename = generate_unique_filename(file.filename)
    file_path = os.path.join(UPLOAD_DIR, unique_filename)

    try:
        # Read and validate file size
        contents = await file.read()

        if len(contents) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"File too large. Maximum size is {MAX_FILE_SIZE / (1024 * 1024):.1f}MB",
            )

        # Save file
        with open(file_path, "wb") as f:
            f.write(contents)

        # Return the URL path
        return {
            "url": f"/static/uploads/{unique_filename}",
            "filename": unique_filename,
            "size": len(contents),
        }

    except HTTPException:
        raise
    except Exception as e:
        # Clean up if file was partially written
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to upload file: {str(e)}",
        )
    finally:
        await file.close()
