# 🚀 Simple Setup - Task Manager

## Quick Development Setup (No Docker)

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL (local installation)

### 1. Clone & Setup Database
```bash
# Create database
createdb taskmanager
```

### 2. Backend (Terminal 1)
```bash
cd backend

# Virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Environment setup
cp .env.example .env
# Edit .env with your database URL

# Database migration
alembic upgrade head

# Start backend
uvicorn main:app --reload
```
✅ Backend: http://localhost:8000

### 3. Frontend (Terminal 2)
```bash
cd frontend

# Install dependencies
npm install

# Environment setup (optional)
cp .env.example .env

# Start frontend
npm start
```
✅ Frontend: http://localhost:3000

## 🎯 That's it!
- Create tasks, toggle completion, change priorities
- Backend API docs: http://localhost:8000/docs
- All data saved in PostgreSQL

## 🔧 Troubleshooting
- **Database connection error**: Check PostgreSQL is running
- **Port conflicts**: Change ports in commands if needed
- **Module not found**: Ensure virtual environment is activated
