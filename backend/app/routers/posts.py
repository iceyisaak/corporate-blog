from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from slugify import slugify
from datetime import datetime

from app.database import get_db
from app.auth import get_current_active_user, get_current_admin_user
from app.models import User, BlogPost
from app.schemas import (
    BlogPost as BlogPostSchema,
    BlogPostCreate,
    BlogPostUpdate,
    BlogPostList,
)

router = APIRouter(prefix="/posts", tags=["posts"])


def generate_unique_slug(db: Session, title: str, existing_id: Optional[int] = None):
    base_slug = slugify(title)
    slug = base_slug
    counter = 1

    while True:
        query = db.query(BlogPost).filter(BlogPost.slug == slug)
        if existing_id:
            query = query.filter(BlogPost.id != existing_id)
        existing = query.first()

        if not existing:
            return slug

        slug = f"{base_slug}-{counter}"
        counter += 1


@router.get("/", response_model=List[BlogPostList])
async def list_published_posts(
    skip: int = 0,
    limit: int = 20,
    search: Optional[str] = Query(None, description="Search in title and content"),
    db: Session = Depends(get_db),
):
    query = db.query(BlogPost).filter(BlogPost.status == "published")

    if search:
        search_filter = or_(
            BlogPost.title.ilike(f"%{search}%"), BlogPost.content.ilike(f"%{search}%")
        )
        query = query.filter(search_filter)

    posts = query.order_by(BlogPost.published_at.desc()).offset(skip).limit(limit).all()
    return posts


@router.get("/admin", response_model=List[BlogPostList])
async def list_all_posts(
    skip: int = 0,
    limit: int = 100,
    status: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    query = db.query(BlogPost)

    # Non-admin users can only see their own posts
    if not current_user.is_admin:
        query = query.filter(BlogPost.author_id == current_user.id)

    if status:
        query = query.filter(BlogPost.status == status)

    posts = query.order_by(BlogPost.created_at.desc()).offset(skip).limit(limit).all()
    return posts


@router.get("/by-id/{post_id}", response_model=BlogPostSchema)
async def get_post_by_id(
    post_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")

    # Check permissions
    if not current_user.is_admin and post.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view this post")

    return post


@router.get("/{slug}", response_model=BlogPostSchema)
async def get_post(slug: str, db: Session = Depends(get_db)):
    post = db.query(BlogPost).filter(BlogPost.slug == slug).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")

    # Only return published posts to public, unless user is author or admin
    if post.status != "published":
        # This would need authentication check in a real implementation
        pass

    return post


@router.post("/", response_model=BlogPostSchema, status_code=status.HTTP_201_CREATED)
async def create_post(
    post_data: BlogPostCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    slug = generate_unique_slug(db, post_data.title)

    published_at = None
    if post_data.status == "published":
        published_at = datetime.utcnow()

    db_post = BlogPost(
        title=post_data.title,
        slug=slug,
        content=post_data.content,
        excerpt=post_data.excerpt or post_data.content[:200] + "...",
        featured_image_url=post_data.featured_image_url,
        image_alt_text=post_data.image_alt_text,
        status=post_data.status,
        author_id=current_user.id,
        published_at=published_at,
    )
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post


@router.put("/{post_id}", response_model=BlogPostSchema)
async def update_post(
    post_id: int,
    post_data: BlogPostUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    db_post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not db_post:
        raise HTTPException(status_code=404, detail="Post not found")

    # Check permissions
    if not current_user.is_admin and db_post.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to edit this post")

    update_data = post_data.dict(exclude_unset=True)

    # Update slug if title changed
    if "title" in update_data and update_data["title"] != db_post.title:
        update_data["slug"] = generate_unique_slug(db, update_data["title"], post_id)

    # Update excerpt if content changed and no excerpt provided
    if "content" in update_data and not update_data.get("excerpt"):
        update_data["excerpt"] = update_data["content"][:200] + "..."

    # Update published_at if status changed to published
    if "status" in update_data:
        if update_data["status"] == "published" and db_post.status != "published":
            update_data["published_at"] = datetime.utcnow()
        elif update_data["status"] == "draft":
            update_data["published_at"] = None

    for key, value in update_data.items():
        setattr(db_post, key, value)

    db.commit()
    db.refresh(db_post)
    return db_post


@router.delete("/{post_id}")
async def delete_post(
    post_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    db_post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not db_post:
        raise HTTPException(status_code=404, detail="Post not found")

    # Check permissions
    if not current_user.is_admin and db_post.author_id != current_user.id:
        raise HTTPException(
            status_code=403, detail="Not authorized to delete this post"
        )

    db.delete(db_post)
    db.commit()
    return {"message": "Post deleted successfully"}
