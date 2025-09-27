const express = require('express');
const rateLimit = require('express-rate-limit');
const { register, login, getProfile } = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');
const { 
  validateRegistration, 
  validateLogin, 
  handleValidationErrors 
} = require('../middleware/validation');

const router = express.Router();

// Rate limiting for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again later.',
    error: 'RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Registration route
router.post('/register', 
  authLimiter,
  validateRegistration, 
  handleValidationErrors, 
  register
);

// Login route
router.post('/login', 
  authLimiter,
  validateLogin, 
  handleValidationErrors, 
  login
);

// Get current user profile
router.get('/profile', authenticateToken, getProfile);

module.exports = router;