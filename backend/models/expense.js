import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  paidBy: String,
  participants: [String],

  splitAmount: Number,

  splits: [
    {
      from: String,
      to: String,
      amount: Number
    }
  ]
});

export default mongoose.model("Expense", expenseSchema);