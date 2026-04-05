import mongoose from 'mongoose';

const planSchema = new mongoose.Schema({
  planName: { type: String, required: true }, // e.g., "Monthly Basic"
  price: { type: Number, required: true },
  durationDays: { type: Number, default: 30 },
  features: [String], // e.g., ["Free Trainer", "Steam Bath", "24/7 Access"]
  isBestValue: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Plan', planSchema);