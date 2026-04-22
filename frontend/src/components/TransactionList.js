import React from 'react';

function TransactionList({ transactions, onDelete }) {
  return (
    <div>
      <h2>Transactions</h2>
      <ul>
        {transactions.map((t) => (
          <li key={t.id}>
            {t.date} - {t.type} - {t.category} - ${t.amount}
            <button onClick={() => onDelete(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;