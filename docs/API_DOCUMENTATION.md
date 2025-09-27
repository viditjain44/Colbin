# Colbin Recruitment Platform - API Documentation

## Overview

The Colbin Recruitment Platform API is a RESTful API built with Node.js and Express.js. It provides endpoints for user authentication, profile management, and secure data operations.

## Base URL

- Development: `http://localhost:3000`


## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Response Format

All API responses follow this consistent format:

```json
{
  "success": boolean,
  "message": "Response message",
  "data": {
    // Response data
  },
  "error": "ERROR_CODE" // Only present on errors
}
```

## Endpoints

### Authentication Endpoints

#### 1. Register User

**POST** `/api/auth/register`

Creates a new user account.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe", 
  "email": "john.doe@example.com",
  "password": "SecurePassword123!",
  "phone": "+1234567890", // optional
  "dateOfBirth": "1990-01-01", // optional, ISO format
  "address": "123 Main St, City, Country", // optional
  "bio": "Software developer with 5 years experience", // optional
  "skills": ["JavaScript", "React", "Node.js"], // optional
  "experienceYears": 5 // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "john.doe@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "phone": "+1234567890",
      "date_of_birth": "1990-01-01T00:00:00.000Z",
      "address": "123 Main St, City, Country",
      "bio": "Software developer with 5 years experience",
      "skills": ["JavaScript", "React", "Node.js"],
      "experience_years": 5,
      "created_at": "2024-01-01T12:00:00.000Z",
      "updated_at": "2024-01-01T12:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Validation Rules:**
- `firstName`: Required, 1-50 characters
- `lastName`: Required, 1-50 characters  
- `email`: Required, valid email format, unique
- `password`: Required, minimum 8 characters, must contain uppercase, lowercase, number, and special character
- `phone`: Optional, valid phone number format
- `dateOfBirth`: Optional, valid ISO date
- `experienceYears`: Optional, integer 0-50
- `skills`: Optional, array of strings (1-50 characters each)

**Error Responses:**
- `400 Bad Request`: Validation errors
- `409 Conflict`: Email already exists

---

#### 2. Login User

**POST** `/api/auth/login`

Authenticates a user and returns a JWT token.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "SecurePassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      // User object (same as register)
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- `400 Bad Request`: Validation errors
- `401 Unauthorized`: Invalid credentials

---

#### 3. Get Current User Profile

**GET** `/api/auth/profile`

Returns the current authenticated user's profile.

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "user": {
      // User object without password
    }
  }
}
```

**Error Responses:**
- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: User not found

---

### User Management Endpoints

#### 1. Get User Profile

**GET** `/api/user/profile`

Returns the authenticated user's profile (same as auth endpoint).

**Headers:**
```
Authorization: Bearer <jwt-token>
```

---

#### 2. Update User Profile

**PUT** `/api/user/profile`

Updates the authenticated user's profile information.

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Request Body:**
```json
{
  "firstName": "John Updated",
  "lastName": "Doe Updated",
  "phone": "+1234567891",
  "dateOfBirth": "1990-01-02",
  "address": "456 New St, City, Country",
  "bio": "Updated bio information",
  "skills": ["JavaScript", "React", "Node.js", "Python"],
  "experienceYears": 6
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "user": {
      // Updated user object
    }
  }
}
```

**Validation Rules:**
- All fields are optional
- Same validation rules as registration apply to provided fields

**Error Responses:**
- `400 Bad Request`: Validation errors
- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: User not found

---

### System Endpoints

#### 1. Health Check

**GET** `/health`

Returns the API health status.

**Response:**
```json
{
  "success": true,
  "message": "Server is healthy",
  "data": {
    "status": "OK",
    "timestamp": "2024-01-01T12:00:00.000Z",
    "uptime": 3600.123
  }
}
```

---

## Error Handling

### Standard Error Codes

- `MISSING_TOKEN`: Authorization token not provided
- `INVALID_TOKEN`: Authorization token is invalid or expired
- `USER_NOT_FOUND`: Requested user does not exist
- `EMAIL_ALREADY_EXISTS`: Email address is already registered
- `INVALID_CREDENTIALS`: Login credentials are incorrect
- `VALIDATION_FAILED`: Request data failed validation
- `RATE_LIMIT_EXCEEDED`: Too many requests from client
- `SERVER_ERROR`: Internal server error

### Error Response Format

```json
{
  "success": false,
  "message": "Human readable error message",
  "error": "ERROR_CODE",
  "errors": [ // Only present for validation errors
    {
      "field": "fieldName",
      "message": "Field specific error message",
      "value": "invalid value"
    }
  ]
}
```

## Rate Limiting

The API implements rate limiting:

- **General endpoints**: 100 requests per 15 minutes per IP
- **Authentication endpoints**: 5 requests per 15 minutes per IP

Rate limit headers are included in responses:
- `X-RateLimit-Limit`: Request limit per window
- `X-RateLimit-Remaining`: Requests remaining in current window
- `X-RateLimit-Reset`: Time when rate limit resets

## Security Features

1. **Password Hashing**: Passwords are hashed using bcrypt with 12 salt rounds
2. **JWT Tokens**: Secure token-based authentication with 7-day expiry
3. **Input Validation**: Comprehensive server-side validation using express-validator
4. **CORS**: Cross-origin resource sharing protection
5. **Helmet**: Security headers protection
6. **Rate Limiting**: Request throttling to prevent abuse
7. **SQL Injection Prevention**: Parameterized queries with SQLite

## Development vs Production

### Development Configuration
- CORS allows `localhost:3000` and `127.0.0.1:3000`
- Detailed error messages in responses
- Console logging enabled

### Production Considerations
- Update CORS to allow only production domain
- Generic error messages for security
- Disable detailed logging
- Use environment variables for secrets
- Implement proper SSL/TLS
- Use production database (PostgreSQL recommended)

## Testing the API

### Using curl

**Register a new user:**
```bash
curl -X POST http://localhost:5000/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "TestPassword123!",
    "skills": ["JavaScript", "React"]
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "test@example.com",
    "password": "TestPassword123!"
  }'
```

**Get profile (replace TOKEN with actual JWT):**
```bash
curl -X GET http://localhost:5000/api/user/profile \\
  -H "Authorization: Bearer TOKEN"
```

### Using Postman

1. Import the provided Postman collection (if available)
2. Set up environment variables for base URL and token
3. Use the authentication endpoints to get a token
4. Use the token in protected endpoints

---

*This documentation covers all available endpoints and their usage patterns for the Colbin Recruitment Platform API.*