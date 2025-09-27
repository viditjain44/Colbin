const express = require('express');
const { updateProfile, getProfile } = require('../controllers/userController');
const { authenticateToken } = require('../middleware/auth');
const { 
  validateProfileUpdate, 
  handleValidationErrors 
} = require('../middleware/validation');

const router = express.Router();

// All user routes require authentication
router.use(authenticateToken);

// Get user profile
router.get('/profile', getProfile);

// Update user profile
router.put('/profile', 
  validateProfileUpdate, 
  handleValidationErrors, 
  updateProfile
);

module.exports = router;