# 🚀 Task Manager - Full-Stack Todo Application

A modern, full-stack task management application built with **React 18 + TypeScript** frontend and **FastAPI + SQLAlchemy** backend. Features beautiful UI, smooth animations, and comprehensive task management capabilities.

## 📸 Screenshots

- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:8000`
- **API Documentation**: `http://localhost:8000/docs`

## ✨ Key Features

### 🎯 Task Management
- ✅ **Create Tasks** - Intuitive form with validation
- 🔄 **Toggle Completion** - One-click completion toggle
- ✏️ **Inline Editing** - Built-in editor with Enter/Escape shortcuts
- 🗑️ **Delete Tasks** - Smooth animated removal
- 🧹 **Clear Completed** - Bulk delete completed tasks

### 🎨 Priority System
- 🔴 **High Priority** - Red indicator
- 🟡 **Medium Priority** - Orange indicator  
- 🟢 **Low Priority** - Green indicator
- 🔄 **Quick Priority Change** - One-click priority updates

### 🔍 Filtering & Sorting
- 📋 **All Tasks** - Complete task list
- ⏳ **Active** - Incomplete tasks only
- ✅ **Completed** - Finished tasks only
- 🔄 **Auto-sorting** - By status and priority

### 📊 Statistics & Analytics
- 📈 **Progress Bar** - Visual completion indicator
- 🔢 **Counters** - Total, active, completed counts
- 📊 **Real-time Updates** - Live statistics

### 💾 Data Management
- 🔄 **Auto-sync** - Real-time frontend-backend synchronization
- 📤 **Export/Import** - JSON data export/import functionality
- 💾 **Persistent Storage** - PostgreSQL database backend
- 🔄 **Data Recovery** - Reliable data persistence

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe JavaScript
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful SVG icons
- **Axios** - HTTP client for API communication
- **CSS3** - Modern styling with gradients and animations

### Backend
- **FastAPI** - High-performance Python web framework
- **SQLAlchemy** - Python SQL toolkit and ORM
- **Alembic** - Database migration tool
- **PostgreSQL** - Robust relational database
- **Pydantic** - Data validation using Python type annotations
- **Async/Await** - Asynchronous request handling

### Architecture
- **Component-based Frontend** - Reusable React components
- **RESTful API** - Clean HTTP API design
- **Database Migrations** - Version-controlled schema changes
- **Type Safety** - End-to-end TypeScript + Pydantic validation
- **CORS Enabled** - Cross-origin resource sharing

## 🚀 Quick Start

### Prerequisites
- **Node.js** 16+ and npm
- **Python** 3.8+ and pip
- **PostgreSQL** database (local installation)

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Create virtual environment**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Setup PostgreSQL database**
```bash
# Create database (PostgreSQL must be installed)
createdb taskmanager
```

5. **Create environment file**
```bash
cp .env.example .env
```

Edit `.env` with your settings:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/taskmanager
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
```

6. **Initialize database**
```bash
alembic upgrade head
```

7. **Run the backend server**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: `http://localhost:8000`
API documentation: `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.example .env
```

Edit `.env`:
```env
REACT_APP_API_URL=http://localhost:8000
REACT_APP_APP_NAME=Task Manager
```

4. **Start development server**
```bash
npm start
```

Frontend will be available at: `http://localhost:3000`

### Production Build

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
cd backend
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

## 🔌 API Endpoints

### Task Management
```http
GET    /api/todos/all           # Get all tasks (with filtering)
POST   /api/todos/create        # Create new task
PUT    /api/todos/update/{id}   # Update task
PATCH  /api/todos/{id}/toggle   # Toggle completion
PATCH  /api/todos/{id}/priority # Update priority
DELETE /api/todos/{id}          # Delete task
DELETE /api/todos/completed     # Clear completed tasks
```

### Data Management
```http
GET    /api/todos/export        # Export tasks to JSON
POST   /api/todos/import        # Import tasks from JSON
```

### Legacy Support (Backward Compatibility)
```http
GET    /todos/all               # Legacy: Get all tasks
DELETE /todos/completed         # Legacy: Clear completed
```

## 🎨 Design System

### Color Palette
```css
/* Primary Gradient */
Primary: #667eea → #764ba2

/* Priority Colors */
High:   #ff4757 (Red)
Medium: #ffa502 (Orange)
Low:    #2ed573 (Green)

/* Background */
Background: #f5f7fa → #c3cfe2

/* Accents */
Success: #4facfe → #00f2fe
Warning: #f093fb → #f5576c
```

### UI Components
- **Cards** - Rounded corners, shadows, gradients
- **Buttons** - Hover effects, click animations
- **Forms** - Focus states, validation feedback
- **Animations** - 300ms smooth transitions

## 🗄️ Database Schema

### Tasks Table
```sql
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    text VARCHAR(500) NOT NULL,
    completed BOOLEAN DEFAULT FALSE NOT NULL,
    priority VARCHAR(10) DEFAULT 'medium' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE
);
```

### Priority Enum
```python
class PriorityEnum(enum.Enum):
    low = "low"
    medium = "medium"
    high = "high"
```

## 🧪 Testing

### Manual Testing Checklist
- ✅ Create tasks with different priorities
- ✅ Edit task text inline
- ✅ Toggle task completion
- ✅ Change task priorities
- ✅ Filter by status (all/active/completed)
- ✅ Delete individual tasks
- ✅ Clear all completed tasks
- ✅ Export/Import task data
- ✅ Verify statistics accuracy

### Frontend Testing
```bash
cd frontend
npm test
```

### Backend Testing
```bash
cd backend
pytest  # After setting up pytest
```

## 🔧 Environment Configuration

### Backend Environment Variables
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/dbname

# Security
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256

# Optional
DEBUG=True
CORS_ORIGINS=["http://localhost:3000"]
```


## 🎯 Future Enhancements

### Planned Features
- 🌙 **Dark Theme** - Toggle between light/dark modes
- 🔔 **Notifications** - Task reminders and alerts
- 📅 **Due Dates** - Calendar integration
- 🏷️ **Tags** - Task categorization
- 🔍 **Search** - Full-text search functionality


## 🙏 Acknowledgments

- **React Team** - For the amazing React framework
- **FastAPI Team** - For the high-performance web framework
- **Framer Motion** - For beautiful animations
- **Lucide** - For the beautiful icon set

---

**Built for efficient task management and productivity**

*Task Manager - Your reliable companion for organizing time and achieving goals!*

