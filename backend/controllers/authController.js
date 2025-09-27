const User = require('../models/User');
const { generateToken } = require('../utils/jwt');

// Register a new user
const register = async (req, res) => {
  try {
    const { email, password, firstName, lastName, phone, dateOfBirth, address, bio, skills, experienceYears } = req.body;

    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User with this email already exists',
        error: 'EMAIL_ALREADY_EXISTS'
      });
    }

    // Hash the password
    const hashedPassword = await User.hashPassword(password);

    // Create new user
    const result = await User.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      phone,
      dateOfBirth,
      address,
      bio,
      skills,
      experienceYears
    });

    // Generate JWT token
    const token = generateToken({
      userId: result.id,
      email: email
    });

    // Get user profile (without password)
    const userProfile = await User.getProfile(result.id);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: userProfile,
        token: token
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle specific database errors
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(409).json({
        success: false,
        message: 'User with this email already exists',
        error: 'EMAIL_ALREADY_EXISTS'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error during registration',
      error: 'REGISTRATION_FAILED'
    });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
        error: 'INVALID_CREDENTIALS'
      });
    }

    // Compare password
    const isValidPassword = await User.comparePassword(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
        error: 'INVALID_CREDENTIALS'
      });
    }

    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      email: user.email
    });

    // Get user profile (without password)
    const userProfile = await User.getProfile(user.id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: userProfile,
        token: token
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during login',
      error: 'LOGIN_FAILED'
    });
  }
};

// Get current user profile
const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const userProfile = await User.getProfile(userId);

    if (!userProfile) {
      return res.status(404).json({
        success: false,
        message: 'User profile not found',
        error: 'PROFILE_NOT_FOUND'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile retrieved successfully',
      data: {
        user: userProfile
      }
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while fetching profile',
      error: 'PROFILE_FETCH_FAILED'
    });
  }
};

module.exports = {
  register,
  login,
  getProfile
};