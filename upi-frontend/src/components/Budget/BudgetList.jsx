import React from 'react';
import { budgetAPI } from '../../api/api';

const BudgetList = ({ budgets, onBudgetDeleted }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      try {
        await budgetAPI.delete(id);
        onBudgetDeleted();
      } catch (error) {
        console.error('Error deleting budget:', error);
      }
    }
  };

  if (budgets.length === 0) {
    return <p style={{ textAlign: 'center', color: '#718096', padding: '20px' }}>No budgets found</p>;
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Limit Amount</th>
            <th>Month</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {budgets.map((budget) => (
            <tr key={budget.budgetId}>
              <td>{budget.category}</td>
              <td style={{ fontWeight: 'bold', color: '#2d3748' }}>
                ₹{budget.limitAmount.toFixed(2)}
              </td>
              <td>{budget.month}</td>
              <td>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(budget.budgetId)}
                  style={{ padding: '5px 12px', fontSize: '12px' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BudgetList;