# Database Schema Documentation

## Overview

The Colbin Recruitment Platform uses SQLite as the database for development simplicity, with the ability to easily migrate to PostgreSQL for production. The schema is designed to handle user authentication, profile management, and extensibility for future recruitment features.

## Database Configuration

- **Development**: SQLite (`database.sqlite`)
- **Production Recommended**: PostgreSQL
- **ORM**: None (Raw SQL with parameterized queries)
- **Migration**: Schema is created automatically on server startup

## Tables

### 1. Users Table

The primary table storing user account information and profiles.

```sql
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT,
  date_of_birth DATE,
  address TEXT,
  bio TEXT,
  skills TEXT, -- JSON string of skills array
  experience_years INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### Field Descriptions

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY, AUTO INCREMENT | Unique identifier for each user |
| `email` | TEXT | UNIQUE, NOT NULL | User's email address (login identifier) |
| `password_hash` | TEXT | NOT NULL | Bcrypt hashed password (12 salt rounds) |
| `first_name` | TEXT | NOT NULL | User's first name |
| `last_name` | TEXT | NOT NULL | User's last name |
| `phone` | TEXT | NULLABLE | User's phone number |
| `date_of_birth` | DATE | NULLABLE | User's date of birth |
| `address` | TEXT | NULLABLE | User's physical address |
| `bio` | TEXT | NULLABLE | User's biography/description (max 500 chars) |
| `skills` | TEXT | NULLABLE | JSON array of skills stored as string |
| `experience_years` | INTEGER | DEFAULT 0 | Years of professional experience |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Account creation timestamp |
| `updated_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Last profile update timestamp |

#### Indexes

```sql
-- Unique index on email for fast lookups and constraint enforcement
CREATE UNIQUE INDEX idx_users_email ON users(email);

-- Index on created_at for temporal queries
CREATE INDEX idx_users_created_at ON users(created_at);
```

#### Data Constraints

**Application Level Constraints:**
- `email`: Valid email format, unique across system
- `password`: Minimum 8 characters, must contain uppercase, lowercase, number, special character
- `first_name`: 1-50 characters, trimmed
- `last_name`: 1-50 characters, trimmed
- `phone`: Valid international phone number format
- `bio`: Maximum 500 characters
- `skills`: Array of strings, each 1-50 characters
- `experience_years`: Integer between 0-50
- `address`: Maximum 200 characters

**Database Level Constraints:**
- `email` UNIQUE constraint prevents duplicate accounts
- `NOT NULL` constraints on required fields
- `DEFAULT` values for timestamps and experience

#### Sample Data

```sql
INSERT INTO users (
  email, password_hash, first_name, last_name, phone, 
  date_of_birth, address, bio, skills, experience_years
) VALUES (
  'john.doe@example.com',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/AxQ/8Nz/C',
  'John',
  'Doe',
  '+1234567890',
  '1990-01-15',
  '123 Developer St, Tech City, TC 12345',
  'Full-stack developer with expertise in modern web technologies. Passionate about building scalable applications and mentoring junior developers.',
  '["JavaScript", "React", "Node.js", "Python", "PostgreSQL", "AWS"]',
  5
);
```

## Data Types and Storage

### Skills Storage

Skills are stored as JSON strings in the `skills` column to maintain simplicity while allowing flexible querying:

```javascript
// Application side
const skills = ["JavaScript", "React", "Node.js"];
const skillsJson = JSON.stringify(skills); // Store in database

// When retrieving
const retrievedSkills = JSON.parse(skillsJson); // Parse from database
```

### Date Handling

- Dates are stored in ISO format: `YYYY-MM-DD`
- Timestamps use SQLite's `DATETIME` type with ISO format
- Application handles timezone conversion as needed

### Password Security

- Passwords are never stored in plain text
- bcrypt with 12 salt rounds provides strong hash security
- Password validation happens at application level before hashing

## Database Operations

### Create User

```sql
INSERT INTO users (
  email, password_hash, first_name, last_name, phone,
  date_of_birth, address, bio, skills, experience_years
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
```

### Find User by Email (Login)

```sql
SELECT * FROM users WHERE email = ?;
```

### Find User by ID

```sql
SELECT * FROM users WHERE id = ?;
```

### Get User Profile (Exclude Password)

```sql
SELECT id, email, first_name, last_name, phone, date_of_birth,
       address, bio, skills, experience_years, created_at, updated_at
FROM users WHERE id = ?;
```

### Update User Profile

```sql
UPDATE users SET 
  first_name = ?, last_name = ?, phone = ?, date_of_birth = ?,
  address = ?, bio = ?, skills = ?, experience_years = ?,
  updated_at = CURRENT_TIMESTAMP
WHERE id = ?;
```

## Data Integrity

### Primary Key Strategy

- Uses auto-incrementing integers for simplicity
- Provides fast joins and references
- Sequential nature helpful for ordering and pagination

### Referential Integrity

Currently no foreign key relationships, but designed for future extension:

```sql
-- Future job applications table
CREATE TABLE job_applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  job_id INTEGER NOT NULL,
  status TEXT NOT NULL,
  applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Data Validation

**Database Level:**
- UNIQUE constraints prevent duplicate emails
- NOT NULL constraints enforce required fields
- CHECK constraints could be added for value ranges

**Application Level:**
- Comprehensive input validation using express-validator
- Data sanitization before storage
- Type checking and format validation

## Performance Considerations

### Current Indexes

1. **Primary Key Index**: Automatic on `id` column
2. **Email Unique Index**: For login lookups and uniqueness
3. **Created At Index**: For temporal sorting and filtering

### Query Optimization

**Fast Operations:**
- User lookup by ID (primary key)
- User lookup by email (unique index)
- User authentication queries

**Potentially Slow Operations:**
- Full-text search in bio field (consider full-text index for production)
- Skills searching within JSON (consider normalization for complex queries)

### Scalability Recommendations

For high-traffic production:

1. **Skills Normalization**: Create separate `user_skills` table
2. **Database Migration**: Move from SQLite to PostgreSQL
3. **Connection Pooling**: Implement database connection pooling
4. **Read Replicas**: For read-heavy workloads
5. **Caching**: Redis for session and frequently accessed data

## Migration Strategy

### Development to Production

```sql
-- PostgreSQL equivalent
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  phone VARCHAR(20),
  date_of_birth DATE,
  address VARCHAR(500),
  bio TEXT,
  skills JSONB, -- PostgreSQL native JSON
  experience_years INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- PostgreSQL indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);
CREATE INDEX idx_users_skills ON users USING GIN(skills); -- For JSON queries
```

### Data Migration Script

```javascript
// Example migration helper
async function migrateToPostgreSQL() {
  // 1. Export from SQLite
  const users = await exportUsersFromSQLite();
  
  // 2. Transform data if needed
  const transformedUsers = users.map(user => ({
    ...user,
    skills: JSON.parse(user.skills || '[]')
  }));
  
  // 3. Import to PostgreSQL
  await importUsersToPostgreSQL(transformedUsers);
}
```

## Backup and Recovery

### Development Backup

```bash
# SQLite backup
cp database.sqlite database_backup_$(date +%Y%m%d_%H%M%S).sqlite

# Or using SQLite command
sqlite3 database.sqlite ".backup database_backup.sqlite"
```

### Production Backup Strategy

```bash
# PostgreSQL backup
pg_dump -h localhost -U username -d dbname > backup_$(date +%Y%m%d_%H%M%S).sql

# Automated backup script
#!/bin/bash
BACKUP_DIR="/backups/colbin-platform"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
pg_dump -h $DB_HOST -U $DB_USER -d $DB_NAME > $BACKUP_DIR/backup_$TIMESTAMP.sql
```

## Security Considerations

### Password Storage
- Bcrypt hashing with salt rounds 12
- Passwords never logged or exposed in responses
- Password field excluded from profile queries

### Data Access
- All queries use parameterized statements
- No direct SQL injection vulnerability
- Input sanitization at application layer

### Sensitive Data
- Email addresses are required but protected
- Phone numbers are optional and encrypted in transit
- Personal information access requires authentication

---

*This schema supports the current requirements while providing a foundation for future recruitment platform features.*