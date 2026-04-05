import mongoose from 'mongoose';

const querySchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  message: String,
  status: { type: String, enum: ['New', 'Contacted', 'Resolved'], default: 'New' }
}, { timestamps: true });

export default mongoose.model('Query', querySchema);