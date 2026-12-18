const User = require('../models/User');

const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  try {
    // Admin-only route (protected by adminMiddleware), but add defense-in-depth check
    const query = { _id: req.params.id };
    // Admins can view any user, but users can only view themselves
    if (req.user.role !== 'admin') {
      query._id = req.user._id;
    }
    const user = await User.findOne(query).select('-password');
    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 404;
      return next(error);
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsers, getUser };
