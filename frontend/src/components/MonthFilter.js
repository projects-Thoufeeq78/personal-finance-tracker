import React from 'react';

function MonthFilter({ month, onChange }) {
  return (
    <div>
      <label>Filter by Month:</label>
      <input
        type="month"
        value={month}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default MonthFilter;