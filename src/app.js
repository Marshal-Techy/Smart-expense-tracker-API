const express = require('express');
const expensesRouter = require('./routes/expenses');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

/**
 * Home Route
 * GET /
 */
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "🚀 Smart Expense Tracker API is running successfully.",
        version: "1.0.0",
        endpoints: {
            home: "/",
            getAllExpenses: "GET /expenses",
            addExpense: "POST /expenses",
            deleteExpense: "DELETE /expenses/:id",
            totalExpenses: "GET /expenses/total",
            categoryTotal: "GET /expenses/total?category=Food",
            filterExpenses: "GET /expenses?category=Food"
        }
    });
});

// Expense Routes
app.use('/expenses', expensesRouter);

module.exports = app;