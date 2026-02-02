# Corporate Blog

Repo: https://github.com/iceyisaak/corporate-blog

A modern corporate blog for small businesses built with FastAPI backend and React/TypeScript frontend.

## Features

- 🔐 Employee authentication system (JWT-based)
- 📝 Blog post management (CRUD operations)
- 📱 Responsive design with TailwindCSS
- 🎨 Clean and professional UI
- 🗄️ SQLite database (no external DB needed)
- 🔍 Search functionality for posts
- 👥 Role-based access control (Admin/Employee)

## Tech Stack

### Backend
- **FastAPI** - Modern, fast web framework
- **SQLAlchemy** - ORM for database operations
- **SQLite** - Lightweight database
- **JWT** - Authentication tokens
- **Pydantic** - Data validation

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Icons

## Project Structure

```
corporate-blog/
├── backend/              # FastAPI application
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py      # FastAPI app entry
│   │   ├── config.py    # Configuration settings
│   │   ├── database.py  # Database connection
│   │   ├── models.py    # SQLAlchemy models
│   │   ├── schemas.py   # Pydantic schemas
│   │   ├── auth.py      # Authentication utilities
│   │   └── routers/     # API route handlers
│   │       ├── auth.py
│   │       ├── users.py
│   │       └── posts.py
│   ├── .env             # Environment variables
│   ├── requirements.txt
│   └── run.py           # Entry point
└── frontend/            # React application
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Route pages
    │   ├── services/    # API services
    │   ├── hooks/       # Custom React hooks
    │   ├── types/       # TypeScript types
    │   └── App.tsx      # Main app component
    ├── package.json
    └── index.html
```

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js 18+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the server:
```bash
python run.py
```

The backend will start at `http://localhost:8000`

**API Documentation:**
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start at `http://localhost:5173`

## Default Credentials

The application automatically creates a default admin user:
- **Email:** admin@company.com
- **Password:** admin123

## Features

### Public Pages
- **Home** - Landing page with featured posts
- **Blog** - All published posts with search
- **Post** - Individual post view

### Admin Dashboard (Requires Login)
- **Dashboard** - Overview with post statistics
- **New Post** - Create blog posts
- **Edit Post** - Update existing posts
- **Manage Posts** - List, filter, and delete posts

## API Endpoints

### Authentication
- `POST /auth/login` - Employee login
- `GET /auth/me` - Get current user info

### Blog Posts (Public)
- `GET /posts/` - List published posts
- `GET /posts/{slug}` - Get post by slug

### Blog Posts (Authenticated)
- `GET /posts/admin` - List all posts (with auth)
- `GET /posts/by-id/{id}` - Get post by ID
- `POST /posts/` - Create new post
- `PUT /posts/{id}` - Update post
- `DELETE /posts/{id}` - Delete post

### Users (Admin Only)
- `GET /users/` - List all employees
- `POST /users/` - Create new employee
- `PUT /users/{id}` - Update employee
- `DELETE /users/{id}` - Deactivate employee

## Configuration

### Backend (.env)
```
DATABASE_URL=sqlite:///./blog.db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
FRONTEND_URL=http://localhost:5173
```

### Frontend
The frontend uses Vite's proxy configuration to forward API requests to the backend during development.

## Authentication Flow

1. User submits credentials at `/admin/login`
2. Backend validates and returns JWT token
3. Token is stored in localStorage
4. Token is sent with all authenticated requests via Authorization header
5. Token expires after 30 minutes (configurable)

## Database Schema

### Users Table
- id (Primary Key)
- email (Unique)
- username (Unique)
- password_hash
- full_name
- is_admin (Boolean)
- is_active (Boolean)
- created_at

### Blog Posts Table
- id (Primary Key)
- title
- slug (Unique)
- content
- excerpt
- status (draft/published)
- author_id (Foreign Key)
- created_at
- updated_at
- published_at

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control
- CORS configuration
- Input validation with Pydantic
- SQL injection protection via SQLAlchemy ORM

## Development

### Backend Development
The backend uses auto-reload during development:
```bash
python run.py
```

### Frontend Development
The frontend uses Vite for fast HMR:
```bash
npm run dev
```

### Linting
```bash
npm run lint
```

## Production Deployment

### Backend
1. Set `SECRET_KEY` to a secure random value
2. Use environment variables for configuration
3. Run with production ASGI server (e.g., Gunicorn with Uvicorn workers)

### Frontend
1. Build the production bundle:
```bash
npm run build
```
2. Serve the `dist` folder with a static file server

## Customization

### Changing the Brand
Edit the following files:
- `frontend/index.html` - Title and meta tags
- `frontend/src/components/Navbar.tsx` - Logo and navigation
- `frontend/tailwind.config.js` - Color scheme

### Adding Features
The modular architecture makes it easy to extend:
- Add new database models in `backend/app/models.py`
- Create new API endpoints in `backend/app/routers/`
- Add new pages in `frontend/src/pages/`

## License

MIT License - feel free to use for commercial or personal projects.

## Support

For issues or questions:
1. Check the API documentation at `/docs`
2. Review the logs in the terminal
3. Ensure both backend and frontend are running

## Roadmap

Future enhancements:
- [ ] Rich text editor (Quill.js or TipTap)
- [ ] Image upload functionality
- [ ] Post categories and tags
- [ ] Email notifications
- [ ] Analytics dashboard
- [ ] Draft auto-save
- [ ] SEO optimization
- [ ] RSS feeds
