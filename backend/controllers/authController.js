import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
};

// POST /api/auth/signup
export const signup = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    // Lock down role assignment: public signup cannot create admins.
    // Admin accounts should be provisioned via seed or a dedicated admin-only flow.
    const safeRole = role === 'organizer' ? 'organizer' : 'student';

    const user = await User.create({ name, email, password, role: safeRole });
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        eventsAttended: user.eventsAttended,
        badges: user.badges.map(b => ({
          name: b.name,
          icon: b.icon,
          description: b.description,
          category: b.category,
          earnedAt: b.earnedAt,
          _id: b._id
        })),
        notifications: user.notifications
      }
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        eventsAttended: user.eventsAttended,
        badges: user.badges.map(b => ({
          name: b.name,
          icon: b.icon,
          description: b.description,
          category: b.category,
          earnedAt: b.earnedAt,
          _id: b._id
        })),
        notifications: user.notifications
      }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me
export const getMe = async (req, res) => {
  const user = req.user;
  res.json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      eventsAttended: user.eventsAttended,
      badges: user.badges.map(b => ({
        name: b.name,
        icon: b.icon,
        description: b.description,
        category: b.category,
        earnedAt: b.earnedAt,
        _id: b._id
      })),
      notifications: user.notifications
    }
  });
};

// PUT /api/auth/me
export const updateMe = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { name, email },
      { new: true, runValidators: true }
    );
    res.json({
      success: true,
      user: {
        id: updated._id,
        name: updated.name,
        email: updated.email,
        role: updated.role,
        eventsAttended: updated.eventsAttended,
        badges: updated.badges.map(b => ({
          name: b.name,
          icon: b.icon,
          description: b.description,
          category: b.category,
          earnedAt: b.earnedAt,
          _id: b._id
        })),
        notifications: updated.notifications
      }
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/auth/change-password
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    // Validation
    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide all password fields' 
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ 
        success: false, 
        message: 'New password must be at least 6 characters' 
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ 
        success: false, 
        message: 'New passwords do not match' 
      });
    }

    // Get user with password field
    const user = await User.findById(req.user._id).select('+password');
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // Verify current password
    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'Current password is incorrect' 
      });
    }

    // Update password (will be hashed by pre-save hook)
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/auth/update-notifications
export const updateNotifications = async (req, res, next) => {
  try {
    const { email, push, reminders, marketing } = req.body;

    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { 
        notifications: {
          email: email !== undefined ? email : true,
          push: push !== undefined ? push : true,
          reminders: reminders !== undefined ? reminders : true,
          marketing: marketing !== undefined ? marketing : false
        }
      },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Notification preferences updated',
      notifications: updated.notifications
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/auth/delete-account
export const deleteAccount = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.user._id);

    res.json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/leaderboard
export const getLeaderboard = async (req, res, next) => {
  try {
    const users = await User.find({ role: 'student' })
      .select('name eventsAttended badges')
      .sort({ eventsAttended: -1 })
      .limit(20);

    const leaderboard = users.map(u => ({
      id: u._id,
      name: u.name,
      eventsAttended: u.eventsAttended,
      badges: u.badges.map(b => ({
        name: b.name,
        icon: b.icon,
        description: b.description,
        category: b.category,
        earnedAt: b.earnedAt,
        _id: b._id
      }))
    }));

    res.json({ success: true, leaderboard });
  } catch (error) {
    next(error);
  }
};
