const express = require("express");
const store = require("../store");
const { validateExpenseInput } = require("../validation");

const router = express.Router();

/**
 * POST /expenses
 * Create a new expense
 */
router.post("/", async (req, res) => {
  const errors = validateExpenseInput(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { title, amount, category, date } = req.body;

  const expense = await store.add({
    title: title.trim(),
    amount,
    category: category.trim(),
    date,
  });

  res.status(201).json(expense);
});

/**
 * GET /expenses/total
 * Total expenses (optional category filter)
 */
router.get("/total", async (req, res) => {
  const { category } = req.query;

  const total = await store.getTotal(category);

  res.json({ total });
});

/**
 * GET /expenses
 * List all expenses
 */
router.get("/", async (req, res) => {
  const { category } = req.query;

  const expenses = await store.getAll(category);

  res.json(expenses);
});

/**
 * DELETE /expenses/:id
 * Delete expense by id
 */
router.delete("/:id", async (req, res) => {
  const deleted = await store.remove(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      error: "Expense not found",
    });
  }

  res.json(deleted);
});

module.exports = router;