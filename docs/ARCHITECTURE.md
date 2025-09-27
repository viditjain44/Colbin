# Colbin Recruitment Platform - Architecture Documentation

## System Overview

The Colbin Recruitment Platform is a full-stack web application built with modern technologies to provide a secure, scalable foundation for technical recruitment. The platform follows a client-server architecture with clear separation between frontend and backend concerns.

## Architecture Diagram

```
┌─────────────────┐    HTTP/HTTPS     ┌─────────────────┐
│                 │ ◄─────────────────► │                 │
│  React Frontend │                   │ Express Backend │
│     (Port 3000) │                   │    (Port 5000)  │
│                 │                   │                 │
└─────────────────┘                   └─────────────────┘
                                               │
                                               │ SQL
                                               ▼
                                      ┌─────────────────┐
                                      │                 │
                                      │ SQLite Database │
                                      │  (database.db)  │
                                      │                 │
                                      └─────────────────┘
```

## Technology Stack

### Backend
- **Runtime**: Node.js (v16+)
- **Framework**: Express.js
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Database**: SQLite (development) / PostgreSQL (production)
- **Validation**: express-validator
- **Security**: helmet, cors, rate limiting

### Frontend
- **Library**: React.js (v18+)
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **State Management**: Context API
- **Styling**: CSS3 (custom styling)

### Development Tools
- **Backend Dev Server**: Nodemon
- **Frontend Dev Server**: Vite
- **Environment Management**: dotenv

## System Architecture

### 1. Frontend Architecture

The React frontend follows a component-based architecture with clear separation of concerns:

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation component
│   └── ProtectedRoute.jsx # Route protection
├── contexts/           # React Context providers
│   └── AuthContext.jsx # Authentication state management
├── pages/              # Page components (route targets)
│   ├── Home.jsx        # Landing page
│   ├── Login.jsx       # User login
│   ├── Register.jsx    # User registration
│   └── Profile.jsx     # User profile management
├── utils/              # Utility functions
│   └── api.js          # API client configuration
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── index.css           # Global styles
```

#### Key Design Patterns

**1. Context API for State Management**
- Centralized authentication state
- User profile management
- Error handling across components

**2. Protected Routes**
- Route-level authentication enforcement
- Automatic redirects for unauthorized access
- Loading states during authentication checks

**3. Custom Hooks Pattern**
- `useAuth()` hook for authentication operations
- Consistent API across components
- Centralized logic for auth operations

### 2. Backend Architecture

The Express backend follows MVC (Model-View-Controller) architecture with additional layers:

```
backend/
├── config/             # Configuration files
│   └── database.js     # Database connection and setup
├── controllers/        # Request handlers
│   ├── authController.js # Authentication logic
│   └── userController.js # User management logic
├── middleware/         # Express middleware
│   ├── auth.js         # JWT authentication middleware
│   └── validation.js   # Input validation rules
├── models/             # Data access layer
│   └── User.js         # User model and database operations
├── routes/             # Route definitions
│   ├── auth.js         # Authentication routes
│   └── user.js         # User management routes
├── utils/              # Utility functions
│   └── jwt.js          # JWT token utilities
├── server.js           # Application entry point
└── .env                # Environment variables
```

#### Layered Architecture

**1. Presentation Layer** (Routes + Controllers)
- HTTP request/response handling
- Input validation and sanitization
- Error response formatting

**2. Business Logic Layer** (Controllers + Models)
- Authentication and authorization logic
- Data processing and transformation
- Business rule enforcement

**3. Data Access Layer** (Models)
- Database operations
- Data validation
- Query abstraction

**4. Infrastructure Layer** (Database + Utilities)
- Database connection management
- JWT token operations
- Security utilities

## Authentication Flow

### Registration Process

```
1. User submits registration form
2. Frontend validates input client-side
3. API request sent to /api/auth/register
4. Backend validates all fields using express-validator
5. Password hashed using bcrypt (12 rounds)
6. User data stored in database
7. JWT token generated and signed
8. User profile and token returned to frontend
9. Frontend stores token in localStorage
10. User redirected to profile page
```

### Login Process

```
1. User submits login credentials
2. Frontend validates input client-side
3. API request sent to /api/auth/login
4. Backend validates email format
5. User looked up in database by email
6. Password compared using bcrypt.compare()
7. JWT token generated if credentials valid
8. User profile and token returned to frontend
9. Frontend stores token in localStorage
10. User redirected to intended page
```

### Authentication Middleware

```javascript
// Request → Authentication Check → Route Handler
Request → extractToken() → verifyToken() → checkUser() → next()
```

The authentication middleware:
1. Extracts JWT from Authorization header
2. Verifies token signature and expiration
3. Checks if user still exists in database
4. Attaches user info to request object
5. Passes control to protected route handler

## Security Architecture

### Security Measures Implemented

**1. Authentication Security**
- JWT tokens with 7-day expiration
- Secure token storage in localStorage
- Automatic token refresh handling
- Password hashing with bcrypt (12 rounds)

**2. Input Validation**
- Server-side validation using express-validator
- Client-side validation for user experience
- Data sanitization and normalization
- SQL injection prevention with parameterized queries

**3. Network Security**
- CORS configuration for cross-origin requests
- Helmet.js for security headers
- Rate limiting (5 auth requests per 15 minutes)
- HTTPS enforcement (production)

**4. Error Handling**
- Generic error messages in production
- Detailed validation errors for development
- No sensitive information in error responses
- Consistent error response format

### Security Headers

```javascript
// Helmet configuration
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));
```

## Database Design

### Entity Relationship

```
┌─────────────────┐
│      Users      │
├─────────────────┤
│ id (PK)         │
│ email (UNIQUE)  │
│ password_hash   │
│ first_name      │
│ last_name       │
│ phone           │
│ date_of_birth   │
│ address         │
│ bio             │
│ skills (JSON)   │
│ experience_years│
│ created_at      │
│ updated_at      │
└─────────────────┘
```

### Future Extensibility

The schema is designed to accommodate future features:

```sql
-- Job postings
CREATE TABLE jobs (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  company_id INTEGER,
  description TEXT,
  requirements TEXT,
  created_at DATETIME
);

-- Job applications
CREATE TABLE applications (
  id INTEGER PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  job_id INTEGER REFERENCES jobs(id),
  status TEXT,
  applied_at DATETIME
);
```

## API Design

### RESTful Principles

The API follows REST conventions:

| HTTP Method | Endpoint | Purpose |
|-------------|----------|---------|
| POST | /api/auth/register | Create new user |
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/profile | Get current user |
| GET | /api/user/profile | Get user profile |
| PUT | /api/user/profile | Update user profile |
| GET | /health | System health check |

### Response Format Standardization

All API responses follow a consistent format:

```javascript
// Success Response
{
  success: true,
  message: "Operation completed successfully",
  data: { /* response data */ }
}

// Error Response
{
  success: false,
  message: "Human readable error message",
  error: "ERROR_CODE",
  errors: [ /* validation errors */ ]
}
```

## Error Handling Strategy

### Frontend Error Handling

**1. Network Errors**
- Axios interceptors catch network failures
- User-friendly error messages displayed
- Retry mechanisms for failed requests

**2. Authentication Errors**
- Automatic logout on 401 responses
- Token refresh on expiration
- Redirect to login page

**3. Validation Errors**
- Field-level error display
- Real-time validation feedback
- Form submission prevention

### Backend Error Handling

**1. Global Error Handler**
- Catches all unhandled errors
- Logs errors for debugging
- Returns consistent error format

**2. Validation Errors**
- express-validator integration
- Field-specific error messages
- Input sanitization

**3. Database Errors**
- Connection failure handling
- Constraint violation handling
- Transaction rollback on errors

## Performance Considerations

### Frontend Optimization

**1. Component Optimization**
- React.memo for expensive components
- useCallback for function memoization
- Lazy loading for route-based code splitting

**2. Bundle Optimization**
- Vite for fast builds and HMR
- Tree shaking for unused code elimination
- Asset optimization and compression

**3. Network Optimization**
- Axios request/response interceptors
- Request cancellation for cleanup
- Error retry mechanisms

### Backend Optimization

**1. Database Optimization**
- Indexed queries for user lookups
- Connection pooling (production)
- Query optimization and profiling

**2. Middleware Optimization**
- Rate limiting to prevent abuse
- Request size limits
- Compression for responses

**3. Security vs Performance Balance**
- Bcrypt rounds optimized for security/speed
- JWT expiration balanced for security/UX
- Validation rules optimized for performance

## Scalability Architecture

### Current Limitations

**Development Setup:**
- SQLite single-file database
- Single server instance
- In-memory session storage

### Production Scalability Plan

**1. Database Scaling**
```
SQLite → PostgreSQL → Read Replicas → Sharding
```

**2. Application Scaling**
```
Single Instance → Load Balancer → Multiple Instances → Container Orchestration
```

**3. Caching Strategy**
```
No Cache → Redis Cache → CDN → Application-level Caching
```

### Horizontal Scaling Architecture

```
                ┌─────────────┐
                │ Load Balancer│
                └──────┬──────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   ┌────▼───┐    ┌────▼───┐    ┌────▼───┐
   │App     │    │App     │    │App     │
   │Instance│    │Instance│    │Instance│
   │   1    │    │   2    │    │   3    │
   └────┬───┘    └────┬───┘    └────┬───┘
        │              │              │
        └──────────────┼──────────────┘
                       │
              ┌────────▼─────────┐
              │ PostgreSQL       │
              │ Primary          │
              └─┬──────────────┬─┘
                │              │
     ┌──────────▼──┐     ┌────▼────┐
     │ Redis Cache │     │ Read    │
     │             │     │ Replica │
     └─────────────┘     └─────────┘
```

## Deployment Architecture

### Development Deployment

```bash
# Backend (Terminal 1)
cd backend
npm run dev     # Runs on localhost:5000

# Frontend (Terminal 2)  
cd frontend
npm run dev     # Runs on localhost:3000
```

### Production Deployment

**1. Traditional Server Deployment**
```bash
# Build frontend
cd frontend && npm run build

# Serve static files from backend
cd backend && npm start
```

**2. Container Deployment**
```dockerfile
# Multi-stage Dockerfile
FROM node:16 AS frontend-build
# ... build frontend

FROM node:16 AS backend
# ... setup backend
COPY --from=frontend-build /app/dist ./public
```

**3. Cloud Deployment Options**
- **Heroku**: Simple deployment with build packs
- **AWS**: EC2 + RDS + CloudFront
- **Vercel**: Frontend hosting with serverless backend
- **Docker**: Containerized deployment on any platform

## Monitoring and Observability

### Logging Strategy

**Backend Logging**
```javascript
// Structured logging
console.log(`[${timestamp}] ${level}: ${message}`, {
  userId: req.user?.id,
  endpoint: req.originalUrl,
  method: req.method,
  duration: responseTime
});
```

**Frontend Error Tracking**
```javascript
// Error boundary for React error catching
window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
  // Send to error tracking service
});
```

### Health Monitoring

**System Health Endpoints**
- `/health` - Basic server health
- `/health/db` - Database connectivity
- `/health/detailed` - System metrics

**Metrics to Monitor**
- Response times
- Error rates
- Database connection pool
- Memory usage
- CPU utilization

## Future Architecture Enhancements

### Phase 1 (MVP+)
- Email verification for registration
- Password reset functionality
- Profile picture upload
- Advanced search and filtering

### Phase 2 (Platform Features)
- Job posting management
- Application tracking
- Recruiter dashboard
- AI-powered matching

### Phase 3 (Enterprise)
- Multi-tenant architecture
- Advanced analytics
- Integration APIs
- Microservices architecture

---

*This architecture provides a solid foundation for the Colbin Recruitment Platform while maintaining flexibility for future enhancements and scaling requirements.*