# Smart Expense Tracker API

## Overview

Smart Expense Tracker API is a RESTful backend application built using **Node.js** and **Express.js** for managing personal expenses.

The application allows users to:

* Add a new expense
* View all expenses
* Filter expenses by category
* Calculate total expenses
* Calculate total expenses for a specific category
* Delete an expense

For simplicity, expense data is stored in a local JSON file (`src/data/expenses.json`). No external database is required.

---

## Tech Stack

* Node.js
* Express.js
* UUID
* Jest
* Supertest

---

## Project Structure

```
smart-expense-tracker/
│
├── README.md
├── AI_NOTES.md
├── package.json
├── package-lock.json
├── .gitignore
│
├── src/
│   ├── app.js
│   ├── server.js
│   ├── store.js
│   ├── validation.js
│   ├── data/
│   │   └── expenses.json
│   └── routes/
│       └── expenses.js
│
└── tests/
    └── expenses.test.js

```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project

```bash
cd smart-expense-tracker
```

Install dependencies

```bash
npm install
```

---

## Start the Server

```bash
npm start
```

The server starts on:

```
http://localhost:3000
```

Available endpoints

```
GET     /
POST    /expenses
GET     /expenses
GET     /expenses?category=Food
GET     /expenses/total
GET     /expenses/total?category=Food
DELETE  /expenses/:id
```

---

## Development Mode

Start with automatic reload

```bash
npm run dev
```

---

## Run Tests

```bash
npm test
```

All API tests should pass successfully.

---

## API Endpoints

### Add Expense

**POST /expenses**

Example Request

```json
{
  "title": "Lunch",
  "amount": 250,
  "category": "Food",
  "date": "2026-08-01"
}
```

---

### Get All Expenses

**GET /expenses**

---

### Filter Expenses

**GET /expenses?category=Food**

---

### Total Expenses

**GET /expenses/total**

---

### Total by Category

**GET /expenses/total?category=Food**

---

### Delete Expense

**DELETE /expenses/:id**

---

## Validation Rules

* title must be a non-empty string
* amount must be a positive number
* category must be a non-empty string
* date must follow YYYY-MM-DD format

---

## Testing

The automated test suite verifies:

* Creating a valid expense
* Validation failures
* Listing expenses
* Filtering by category
* Calculating totals
* Deleting expenses
* Handling missing expense IDs

Run all tests:

```bash
npm test
```
