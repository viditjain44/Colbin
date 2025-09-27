# Colbin Recruitment Platform

> A modern, full-stack recruitment platform prototype with secure authentication, user profiles, and scalable architecture.

**Built for Colbin Full Stack Developer Assignment**

---

## 🚀 Features

- ✅ **User Registration** with comprehensive profile creation
- ✅ **Secure Authentication** using JWT tokens
- ✅ **User Profile Management** with editable information
- ✅ **Responsive Design** that works on all devices
- ✅ **Input Validation** on both client and server side
- ✅ **Security Best Practices** with password hashing and rate limiting
- ✅ **Error Handling** with user-friendly messages
- ✅ **Modern Tech Stack** using React and Node.js

---

## 🏗️ Project Structure

```
colbin-recruitment-platform/
├── 📁 backend/              # Node.js/Express API server
│   ├── 📁 config/           # Database configuration
│   ├── 📁 controllers/      # Request handlers
│   ├── 📁 middleware/       # Authentication & validation
│   ├── 📁 models/           # Database models
│   ├── 📁 routes/           # API routes
│   ├── 📁 utils/            # Helper functions
│   ├── 📄 server.js         # Application entry point
│   └── 📄 .env              # Environment variables
├── 📁 frontend/             # React application
│   ├── 📁 src/
│   │   ├── 📁 components/   # Reusable UI components
│   │   ├── 📁 contexts/     # React Context providers
│   │   ├── 📁 pages/        # Page components
│   │   ├── 📁 utils/        # API utilities
│   │   └── 📄 App.jsx       # Main app component
│   └── 📄 vite.config.js    # Vite configuration
├── 📁 docs/                 # Comprehensive documentation
│   ├── 📄 API_DOCUMENTATION.md
│   ├── 📄 DATABASE_SCHEMA.md
│   └── 📄 ARCHITECTURE.md
└── 📄 README.md             # This file
```

---

## 🛠️ Technology Stack

### Backend
- **Node.js** (v16+) - Runtime environment
- **Express.js** - Web framework
- **SQLite** - Database (development)
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **express-validator** - Input validation
- **helmet** - Security headers
- **cors** - Cross-origin resource sharing
- **express-rate-limit** - Rate limiting

### Frontend
- **React.js** (v18+) - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Styling

---

## ⚡ Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd colbin-recruitment-platform
```

### 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend will start on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:3000`

### 4. Access the Application

Open your browser and navigate to `http://localhost:3000`

---

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | User login | ❌ |
| GET | `/api/auth/profile` | Get current user profile | ✅ |

### User Management Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/user/profile` | Get user profile | ✅ |
| PUT | `/api/user/profile` | Update user profile | ✅ |

### System Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/health` | Server health check | ❌ |

**📖 For detailed API documentation, see [API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md)**

---

## 🗄️ Database Schema

The application uses SQLite for development with a simple but extensible schema:

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT,
  date_of_birth DATE,
  address TEXT,
  skills TEXT, -- JSON array
  experience_years INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

**📖 For complete schema documentation, see [DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md)**

---

## 🏛️ Architecture Overview

The platform follows a clean, layered architecture:

```
┌─────────────────┐    HTTP/HTTPS     ┌─────────────────┐
│  React Frontend │ ◄─────────────────► │ Express Backend │
│   (Port 3000)   │                   │   (Port 5000)   │
└─────────────────┘                   └─────────────────┘
                                               │
                                               ▼
                                      ┌─────────────────┐
                                      │ SQLite Database │
                                      └─────────────────┘
```

### Key Architectural Decisions

1. **JWT Authentication** - Stateless, scalable authentication
2. **React Context API** - Centralized state management
3. **Express Middleware Pattern** - Modular request processing
4. **SQLite for Development** - Easy setup, PostgreSQL for production
5. **RESTful API Design** - Consistent, predictable endpoints

**📖 For detailed architecture documentation, see [ARCHITECTURE.md](docs/ARCHITECTURE.md)**

---

## 🔒 Security Features

- **Password Hashing**: bcrypt with 12 salt rounds
- **JWT Tokens**: Secure authentication with 7-day expiry
- **Input Validation**: Server-side validation using express-validator
- **Rate Limiting**: Prevents brute force attacks
- **CORS Protection**: Configured cross-origin resource sharing
- **Security Headers**: Helmet.js for security headers
- **SQL Injection Prevention**: Parameterized queries
- **XSS Protection**: Input sanitization

---

## ⚠️ Error Handling

The application implements comprehensive error handling:

### Backend Error Handling
- **Validation Errors**: Field-specific error messages
- **Authentication Errors**: Clear unauthorized responses
- **Database Errors**: Proper constraint violation handling
- **Global Error Handler**: Catches all unhandled errors

### Frontend Error Handling
- **Network Errors**: User-friendly error messages
- **Form Validation**: Real-time field validation
- **Authentication Errors**: Automatic logout and redirect
- **Loading States**: Proper loading indicators

---

## 🚦 Testing the Application

### Manual Testing

1. **Register a new user**:
   - Navigate to `/register`
   - Fill in required fields (name, email, password)
   - Add optional fields (phone, skills, etc.)
   - Submit the form

2. **Login**:
   - Navigate to `/login`
   - Enter email and password
   - Verify redirect to profile page

3. **Profile Management**:
   - View profile information
   - Click "Edit Profile" to modify data
   - Update skills, bio, and other fields
   - Save changes and verify updates

### API Testing with curl

```bash
# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "skills": ["JavaScript", "React"]
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'

# Get profile (replace TOKEN with actual JWT)
curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer TOKEN"
```

---

## 📈 Scaling Considerations

### Current Implementation
- SQLite database for development
- Single server instance
- File-based session storage

### Production Recommendations
- **Database**: Migrate to PostgreSQL with read replicas
- **Caching**: Implement Redis for session management
- **Load Balancing**: Multiple application instances
- **CDN**: Static asset delivery
- **Container Deployment**: Docker for consistent deployments
- **Monitoring**: Application performance monitoring

---

## 🐛 Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 3000 and 5000 are available
2. **Database issues**: Delete `backend/database.sqlite` to reset
3. **CORS errors**: Check if backend is running on port 5000
4. **Authentication issues**: Clear localStorage and re-login

### Debug Mode

```bash
# Backend debug logging
NODE_ENV=development npm run dev

# Frontend debug
npm run dev -- --debug
```

---

## 🚀 Deployment

### Development Deployment
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm run dev
```

### Production Deployment
```bash
# Build frontend
cd frontend && npm run build

# Start backend (serves frontend static files)
cd backend && npm start
```

### Environment Variables

Create `backend/.env` file:
```env
PORT=5000
NODE_ENV=production
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
BCRYPT_ROUNDS=12
```

---

## 📖 Documentation

- **[API Documentation](docs/API_DOCUMENTATION.md)** - Complete API reference
- **[Database Schema](docs/DATABASE_SCHEMA.md)** - Database design and operations
- **[Architecture Guide](docs/ARCHITECTURE.md)** - System design and decisions

---

## 🤝 Assignment Requirements Checklist

- ✅ **User Registration API** with email/password
- ✅ **User Login API** with JWT authentication
- ✅ **User Profile Page** built with React
- ✅ **Database Schema** with validations and data integrity
- ✅ **API Documentation** with structure and design decisions
- ✅ **Authentication Flow** explanation
- ✅ **Security Measures** implementation
- ✅ **Error Handling** approach
- ✅ **Scaling Suggestions** for system improvement
- ✅ **Setup Instructions** for easy deployment

---

## 👨‍💻 Developer

**Vidit** - Full Stack Developer

*This project demonstrates modern full-stack development practices with a focus on security, scalability, and maintainable code architecture.*

---

## 📄 License

MIT License - feel free to use this code for learning and development purposes.

---

**Thank you for reviewing the Colbin Recruitment Platform! 🎉**
