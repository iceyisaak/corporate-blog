#!/usr/bin/env python3
import uvicorn
from app.database import SessionLocal, engine, Base
from app.models import User
from app.auth import get_password_hash


def create_default_admin():
    """Create default admin user if not exists"""
    db = SessionLocal()
    try:
        admin = db.query(User).filter(User.email == "admin@company.com").first()
        if not admin:
            admin_user = User(
                email="admin@company.com",
                username="admin",
                password_hash=get_password_hash("admin123"),
                full_name="Administrator",
                is_admin=True,
                is_active=True
            )
            db.add(admin_user)
            db.commit()
            print("✅ Default admin user created:")
            print("   Email: admin@company.com")
            print("   Password: admin123")
        else:
            print("✅ Admin user already exists")
    finally:
        db.close()


if __name__ == "__main__":
    print("🚀 Starting Corporate Blog API...")
    print("📊 Creating database tables...") 
    Base.metadata.create_all(bind=engine)
    
    # Create default admin
    create_default_admin()
    
    print("\n🌐 Starting server...")
    print("📚 API Documentation: http://localhost:8000/docs")
    print("🔧 ReDoc: http://localhost:8000/redoc")
    print("\nPress Ctrl+C to stop the server\n")
    
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
