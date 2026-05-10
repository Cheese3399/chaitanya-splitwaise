import Expense from '../models/expense.js';

export const addExpense = async (req, res) => {
  try {
    const { title, amount, paidBy, participants } = req.body;

    if (!title || !amount || !paidBy || !participants?.length) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // divide equally
    const splitAmount = amount / participants.length;

    // calculate who owes whom
    const splits = [];

    participants.forEach((person) => {
      if (person !== paidBy) {
        splits.push({
          from: person,
          to: paidBy,
          amount: splitAmount
        });
      }
    });

    const expense = await Expense.create({
      title,
      amount,
      paidBy,
      participants,
      splitAmount,
      splits
    });

    res.status(201).json({
      message: "Expense added successfully",
      expense
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message
    });
  }
};