import express from 'express';
import {
  getEvents, getEvent, createEvent, updateEvent,
  approveEvent, deleteEvent, getStats
} from '../controllers/eventController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/stats', protect, getStats);
router.get('/', protect, getEvents);
router.get('/:id', protect, getEvent);
router.post('/', protect, authorize('organizer', 'admin'), createEvent);
router.put('/:id', protect, authorize('organizer', 'admin'), updateEvent);
router.put('/:id/approve', protect, authorize('admin'), approveEvent);
router.delete('/:id', protect, authorize('admin'), deleteEvent);

export default router;
