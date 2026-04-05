import express from 'express';
import { updatePlan, getPlans } from '../controllers/planController.js';

const router = express.Router();

router.get('/all', getPlans);
router.post('/update/:id', updatePlan); // Update existing or create new via ID

export default router;