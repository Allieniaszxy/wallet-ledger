import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  date: String,
  remark: String,
  amount: Number,
  currency: String,
  type: { type: String, enum: ["Credit", "Debit"] },
});

export default mongoose.model("Transaction", transactionSchema);
