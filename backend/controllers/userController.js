const User = require('../models/User');

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const updateData = req.body;

    // Update user profile
    const result = await User.updateProfile(userId, updateData);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found or no changes made',
        error: 'UPDATE_FAILED'
      });
    }

    // Get updated profile
    const updatedProfile = await User.getProfile(userId);

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: updatedProfile
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while updating profile',
      error: 'PROFILE_UPDATE_FAILED'
    });
  }
};

// Get user profile (same as auth controller, but different route)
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
  updateProfile,
  getProfile
};