import express from 'express';
import { checkIn, getScannerStats } from '../controllers/scannerController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/checkin', protect, authorize('organizer', 'admin'), checkIn);
router.get('/stats', protect, authorize('organizer', 'admin'), getScannerStats);

export default router;
