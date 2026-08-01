/**
 * Validate ISO date format (YYYY-MM-DD)
 */
function isValidDate(dateStr) {
  if (typeof dateStr !== "string") return false;

  // Check basic format
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateStr)) return false;

  // Check if the date actually exists
  const date = new Date(`${dateStr}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return false;

  // Ensure dates like 2026-02-31 are rejected
  return date.toISOString().slice(0, 10) === dateStr;
}

/**
 * Validate request body for creating an expense.
 * Returns an array of validation errors.
 */
function validateExpenseInput(body) {
  const errors = [];

  const { title, amount, category, date } = body;

  // Validate title
  if (typeof title !== "string" || title.trim() === "") {
    errors.push("title must be a non-empty string");
  }

  // Validate category
  if (typeof category !== "string" || category.trim() === "") {
    errors.push("category must be a non-empty string");
  }

  // Validate amount
  if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
    errors.push("amount must be a positive number");
  }

  // Validate date
  if (!date || !isValidDate(date)) {
    errors.push("date must be a valid ISO date string (YYYY-MM-DD)");
  }

  return errors;
}

module.exports = {
  validateExpenseInput,
  isValidDate,
};