import express from 'express';
import { addExpense } from '../controllers/expenseController.js';

const router = express.Router();

router.post('/AddExpense', addExpense);

export default router;
