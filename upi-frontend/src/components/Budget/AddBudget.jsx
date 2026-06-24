import React, { useState } from 'react';
import { budgetAPI } from '../../api/api';

const AddBudget = ({ onBudgetAdded }) => {
  const [formData, setFormData] = useState({
    category: '',
    limitAmount: '',
    month: new Date().toISOString().slice(0, 7),
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await budgetAPI.create({
        ...formData,
        limitAmount: parseFloat(formData.limitAmount),
      });
      setFormData({
        category: '',
        limitAmount: '',
        month: new Date().toISOString().slice(0, 7),
      });
      onBudgetAdded();
    } catch (error) {
      console.error('Error adding budget:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
        gap: '10px' 
      }}>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Category"
          required
        />
        <input
          type="number"
          name="limitAmount"
          value={formData.limitAmount}
          onChange={handleChange}
          placeholder="Limit Amount"
          required
          step="0.01"
        />
        <input
          type="month"
          name="month"
          value={formData.month}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Adding...' : '+ Add Budget'}
        </button>
      </div>
    </form>
  );
};

export default AddBudget;