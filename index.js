import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import expenseRoutes from "./routes/expenseRoutes.js";
import feeRoutes from "./routes/feeRoutes.js";
import planRoutes from './routes/planRoutes.js';
import offerRoutes from './routes/offerRoutes.js';
import queryRoutes from './routes/queryRoutes.js';
import authRoutes from './routes/authRoutes.js';


// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/expenses", expenseRoutes);
app.use("/api/fees", feeRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/queries', queryRoutes);
app.use('/api/auth', authRoutes);

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Gym Database Connected!"))
  .catch((err) => console.error("❌ Database Connection Error:", err));

// Basic Route for Testing
app.get("/", (req, res) => {
  res.send("Gym Management API is Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
