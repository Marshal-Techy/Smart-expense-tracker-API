const { v4: uuidv4 } = require("uuid");
const fs = require("fs").promises;
const path = require("path");

const DATA_FILE = path.join(__dirname, "data", "expenses.json");

/**
 * Read all expenses from JSON file.
 */
async function readExpenses() {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

/**
 * Save expenses to JSON file.
 */
async function saveExpenses(expenses) {
  await fs.writeFile(
    DATA_FILE,
    JSON.stringify(expenses, null, 2),
    "utf-8"
  );
}

/**
 * Get all expenses.
 * Optional category filter (case-insensitive).
 */
async function getAll(category) {
  const expenses = await readExpenses();

  if (!category) {
    return expenses;
  }

  return expenses.filter(
    expense =>
      expense.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Calculate total expenses.
 * Optional category filter.
 */
async function getTotal(category) {
  const expenses = await getAll(category);

  return expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );
}

/**
 * Add a new expense.
 */
async function add(expense) {
  const expenses = await readExpenses();

  const newExpense = {
    id: uuidv4(),
    ...expense,
  };

  expenses.push(newExpense);

  await saveExpenses(expenses);

  return newExpense;
}

/**
 * Delete expense by id.
 */
async function remove(id) {
  const expenses = await readExpenses();

  const index = expenses.findIndex(
    expense => expense.id === id
  );

  if (index === -1) {
    return null;
  }

  const deletedExpense = expenses.splice(index, 1)[0];

  await saveExpenses(expenses);

  return deletedExpense;
}

/**
 * Clear all expenses.
 * Used by automated tests.
 */
async function reset() {
  await saveExpenses([]);
}

module.exports = {
  getAll,
  getTotal,
  add,
  remove,
  reset,
};