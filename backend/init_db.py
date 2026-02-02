#!/usr/bin/env python3
"""Initialize the database with proper schema."""

import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.database import engine, Base
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import User
from app.auth import get_password_hash

print("Creating database tables...")
Base.metadata.create_all(bind=engine)
print("✓ Tables created successfully!")

# Check if admin user exists
db = SessionLocal()
admin = db.query(User).filter(User.email == "admin@company.com").first()

if not admin:
    print("\nCreating admin user...")
    admin = User(
        email="admin@company.com",
        username="admin",
        password_hash=get_password_hash("admin123"),
        full_name="Admin User",
        is_admin=True,
        is_active=True,
    )
    db.add(admin)
    db.commit()
    print("✓ Admin user created: admin@company.com")
else:
    print("\n✓ Admin user already exists")

db.close()
print("\n✅ Database initialization complete!")
