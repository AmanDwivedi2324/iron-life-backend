import express from "express";
import { addExpense, getExpenses } from "../controllers/expenseController.js";
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/add", protect, adminOnly, addExpense);
router.get("/all",protect,adminOnly, getExpenses);

export default router;
