import express from 'express';
import { getFeeAlerts, sendEmailNotification } from '../controllers/feeController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Only admin should be able to see who hasn't paid and trigger emails
router.get('/alerts', protect, adminOnly, getFeeAlerts);
router.post('/send-email', protect, adminOnly, sendEmailNotification);

export default router;