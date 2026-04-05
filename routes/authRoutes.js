import express from 'express';
import { register, login, getAllUsers } from '../controllers/authController.js';
import { protect,adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/users', protect, adminOnly, getAllUsers); // For the admin panel tabular view


export default router;