import mongoose from 'mongoose';

const offerSchema = new mongoose.Schema({
  heading: { type: String, required: true }, // e.g., "Holi Special 20% Off"
  description: String,
  price: Number,
  imageUrl: String, // We will use this later for the poster image
  expiresAt: { type: Date, required: true }, // For the "how many days visible" logic
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Offer', offerSchema);