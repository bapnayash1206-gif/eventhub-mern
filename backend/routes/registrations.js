import express from 'express';
import {
  registerForEvent, getMyRegistrations,
  getEventRegistrations, submitEventFeedback
} from '../controllers/registrationController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, authorize('student'), registerForEvent);
router.get('/me', protect, getMyRegistrations);
router.get('/event/:eventId', protect, authorize('organizer', 'admin'), getEventRegistrations);
router.post('/:id/feedback', protect, submitEventFeedback);

export default router;
