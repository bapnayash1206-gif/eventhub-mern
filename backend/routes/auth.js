import express from 'express';
import { body, validationResult } from 'express-validator';
import { signup, login, getMe, updateMe, getLeaderboard, changePassword, updateNotifications, deleteAccount } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      success: false, 
      message: errors.array().map(e => e.msg).join(', ') 
    });
  }
  next();
};

router.post('/signup', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['student', 'organizer', 'admin']).withMessage('Invalid role'),
  validate
], signup);

router.post('/login', [
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  validate
], login);
router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);
router.put('/change-password', protect, changePassword);
router.put('/update-notifications', protect, updateNotifications);
router.delete('/delete-account', protect, deleteAccount);
router.get('/leaderboard', protect, getLeaderboard);

export default router;
