const bcrypt = require('bcryptjs');
const database = require('../config/database');

class User {
  constructor() {
    this.db = database.getDb();
  }

  // Create a new user
  async create(userData) {
    return new Promise((resolve, reject) => {
      const {
        email,
        password,
        firstName,
        lastName,
        phone,
        dateOfBirth,
        address,
       // bio,
        skills,
        experienceYears
      } = userData;

      const query = `
        INSERT INTO users (
          email, password_hash, first_name, last_name, phone,
          date_of_birth, address, bio, skills, experience_years
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      this.db.run(
        query,
        [
          email,
          password, // Already hashed in controller
          firstName,
          lastName,
          phone || null,
          dateOfBirth || null,
          address || null,
         // bio || null,
          skills ? JSON.stringify(skills) : null,
          experienceYears || 0
        ],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id: this.lastID });
          }
        }
      );
    });
  }

  // Find user by email
  async findByEmail(email) {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM users WHERE email = ?';
      
      this.db.get(query, [email], (err, row) => {
        if (err) {
          reject(err);
        } else {
          if (row && row.skills) {
            try {
              row.skills = JSON.parse(row.skills);
            } catch (e) {
              row.skills = [];
            }
          }
          resolve(row);
        }
      });
    });
  }

  // Find user by ID
  async findById(id) {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM users WHERE id = ?';
      
      this.db.get(query, [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          if (row && row.skills) {
            try {
              row.skills = JSON.parse(row.skills);
            } catch (e) {
              row.skills = [];
            }
          }
          resolve(row);
        }
      });
    });
  }

  // Update user profile
  async updateProfile(id, updateData) {
    return new Promise((resolve, reject) => {
      const {
        firstName,
        lastName,
        phone,
        dateOfBirth,
        address,
        bio,
        skills,
        experienceYears
      } = updateData;

      const query = `
        UPDATE users SET 
          first_name = ?, last_name = ?, phone = ?, date_of_birth = ?,
          address = ?, bio = ?, skills = ?, experience_years = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `;

      this.db.run(
        query,
        [
          firstName,
          lastName,
          phone,
          dateOfBirth,
          address,
          bio,
          skills ? JSON.stringify(skills) : null,
          experienceYears,
          id
        ],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ changes: this.changes });
          }
        }
      );
    });
  }

  // Hash password
  async hashPassword(password) {
    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    return await bcrypt.hash(password, saltRounds);
  }

  // Compare password
  async comparePassword(password, hash) {
    return await bcrypt.compare(password, hash);
  }

  // Get user profile (exclude password)
  async getProfile(id) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT id, email, first_name, last_name, phone, date_of_birth,
               address, bio, skills, experience_years, created_at, updated_at
        FROM users WHERE id = ?
      `;
      
      this.db.get(query, [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          if (row && row.skills) {
            try {
              row.skills = JSON.parse(row.skills);
            } catch (e) {
              row.skills = [];
            }
          }
          resolve(row);
        }
      });
    });
  }
}

module.exports = new User();