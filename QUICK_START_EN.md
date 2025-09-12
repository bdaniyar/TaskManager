# 🚀 Quick Start Guide - Task Manager

Get your full-stack Task Manager application running in minutes!

## 🛠️ Development Setup

### Prerequisites
- **Node.js** 16+ and npm
- **Python** 3.8+ and pip
- **PostgreSQL** database (local installation)

### 1. Database Setup (2 minutes)

```bash
# Install PostgreSQL (if not installed)
# macOS: brew install postgresql
# Ubuntu: sudo apt-get install postgresql postgresql-contrib
# Windows: Download from postgresql.org

# Create database
createdb taskmanager
```

### 2. Backend Setup (5 minutes)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup environment
cp .env.example .env
# Edit .env with your database settings

# Run migrations
alembic upgrade head

# Start server
uvicorn main:app --reload
```

### 3. Frontend Setup (3 minutes)

```bash
# Navigate to frontend (new terminal)
cd frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env if needed

# Start development server
npm start
```

## 🎯 Test Your Setup

1. **Open** http://localhost:3000
2. **Create** a new task
3. **Toggle** its completion
4. **Change** its priority
5. **Filter** by status

## 📊 API Testing

Visit http://localhost:8000/docs for interactive API documentation.

Quick test endpoints:
```bash
# Get all tasks
curl http://localhost:8000/api/todos/all

# Create a task
curl -X POST http://localhost:8000/api/todos/create \
  -H "Content-Type: application/json" \
  -d '{"text":"Test task","priority":"high"}'
```

## 🔧 Common Issues

### Backend won't start?
- Check PostgreSQL is running
- Verify DATABASE_URL in .env
- Run `alembic upgrade head`

### Frontend won't connect?
- Ensure backend is running on port 8000
- Check REACT_APP_API_URL in .env
- Verify CORS settings in backend

### Database issues?
```bash
# Reset database
cd backend
alembic downgrade base
alembic upgrade head
```

## 🎨 What's Included

✅ **Complete CRUD operations**
✅ **Real-time UI updates**
✅ **Priority system**
✅ **Filtering & statistics**
✅ **Export/Import functionality**
✅ **Responsive design**
✅ **API documentation**

## 📚 Next Steps

1. **Explore** the codebase
2. **Read** the full README_EN.md
3. **Customize** the design
4. **Add** new features
5. **Deploy** to production

---

**Happy coding! 🚀**

Need help? Check the full documentation in README_EN.md
