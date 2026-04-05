import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // Optional because Google users won't have one
    phone: { type: String },
    googleId: { type: String },
    role: { type: String, enum: ["admin", "member"], default: "member" },

    // Fee Tracking (keeping your previous logic)
    membershipStatus: {
      type: String,
      enum: ["active", "pending", "expired"],
      default: "active",
    },
    nextDueDate: { type: Date },
    reminderSent: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
