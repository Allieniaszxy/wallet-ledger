import { Request, Response } from "express";
import Transaction from "../models/transaction";

export const getAllTransactions = async (req: Request, res: Response) => {
  const transactions = await Transaction.find().sort({ date: -1 });
  res.json(transactions);
};

export const addTransaction = async (req: Request, res: Response) => {
  const newTx = new Transaction(req.body);
  await newTx.save();
  res.status(201).json(newTx);
};
