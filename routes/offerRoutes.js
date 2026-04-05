import express from 'express';
import { createOffer, getActiveOffer } from '../controllers/offerController.js';

const router = express.Router();

router.post('/create', createOffer);
router.get('/active', getActiveOffer); // Next.js will call this to show the popup

export default router;