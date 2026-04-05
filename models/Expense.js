import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true }, // e.g., "New Dumbbells" or "Electricity Bill"
    amount: { type: Number, required: true },
    category: {
      type: String,
      enum: [
        "Equipment",
        "Maintenance",
        "Utilities",
        "Supplements",
        "Marketing",
        "Other",
      ],
      default: "Other",
    },
    description: String,
    date: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export default mongoose.model("Expense", expenseSchema);
