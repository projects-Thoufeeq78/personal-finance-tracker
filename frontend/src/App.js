import React, { useState, useEffect } from 'react';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Summary from './components/Summary';
import MonthFilter from './components/MonthFilter';
import ExpenseChart from './components/ExpenseChart';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [month, setMonth] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, [month]);

  const fetchTransactions = async () => {
    const url = month ? `http://localhost:5000/transactions?month=${month}` : 'http://localhost:5000/transactions';
    const response = await fetch(url);
    const data = await response.json();
    setTransactions(data);
  };

  const addTransaction = async (transaction) => {
    const response = await fetch('http://localhost:5000/transactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transaction),
    });
    if (response.ok) {
      fetchTransactions();
    }
  };

  const deleteTransaction = async (id) => {
    const response = await fetch(`http://localhost:5000/transactions/${id}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      fetchTransactions();
    }
  };

  return (
    <div className="App">
      <h1>Personal Finance Tracker</h1>
      <TransactionForm onAdd={addTransaction} />
      <MonthFilter month={month} onChange={setMonth} />
      <Summary transactions={transactions} />
      <TransactionList transactions={transactions} onDelete={deleteTransaction} />
      <ExpenseChart transactions={transactions} />
    </div>
  );
}

export default App;