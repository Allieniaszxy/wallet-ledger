import express from "express";
import {
  getAllTransactions,
  addTransaction,
} from "../controllers/transactionController";

const router = express.Router();

router.get("/", getAllTransactions);
router.post("/", addTransaction);

export default router;
