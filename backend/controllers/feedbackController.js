import Feedback from '../models/Feedback.js';

// POST /api/feedback
export const submitFeedback = async (req, res, next) => {
  try {
    const { category, rating, message } = req.body;
    const feedback = await Feedback.create({
      userId: req.user._id,
      category,
      rating,
      message
    });
    res.status(201).json({ success: true, feedback });
  } catch (error) {
    next(error);
  }
};

// GET /api/feedback (admin only)
export const getAllFeedback = async (req, res, next) => {
  try {
    const feedbacks = await Feedback.find().populate('userId', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, feedbacks });
  } catch (error) {
    next(error);
  }
};

