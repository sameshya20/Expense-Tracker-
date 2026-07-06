const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    title: String,
    amount: Number,
    type: { type: String, enum: ["income", "expense"] },
    category: String,
    date: { type: Date, default: Date.now },
    note: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);
