# Personal Finance Tracker

A simple full-stack web application for tracking personal finances.

## Tech Stack

- Frontend: React
- Backend: Node.js with Express
- Database: PostgreSQL

## Setup Instructions

1. Clone the repository.
2. Set up PostgreSQL database.
3. Run the SQL script in backend/sql/create_table.sql to create the table.
4. In backend/.env, update the database credentials.
5. Install backend dependencies: cd backend && npm install
6. Start backend: npm start
7. Install frontend dependencies: cd frontend && npm install
8. Start frontend: npm start
9. Open http://localhost:3000

## Features

- Add transactions
- View transactions
- Delete transactions
- Filter by month
- Summary of income, expense, balance
- Pie chart for expenses by category