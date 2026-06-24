import React, { useState } from "react";
import { transactionAPI } from "../../api/api";

const AddTransaction = ({ onTransactionAdded }) => {
  const [formData, setFormData] = useState({
    amount: "",
    type: "EXPENSE",
    category: "",
    description: "",
    transactionDate: new Date().toISOString().split("T")[0],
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
      await transactionAPI.create({
        ...formData,
        amount: parseFloat(formData.amount),
      });
      setFormData({
        amount: "",
        type: "EXPENSE",
        category: "",
        description: "",
        transactionDate: new Date().toISOString().split("T")[0],
      });
      onTransactionAdded();
    } catch (error) {
      console.error("Error adding transaction:", error);
      alert("Error adding transaction: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "10px",
        }}
      >
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="Amount"
          required
          step="0.01"
        />
        <select name="type" value={formData.type} onChange={handleChange} required>
          <option value="EXPENSE">Expense</option>
          <option value="INCOME">Income</option>
        </select>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Category"
          required
        />
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
        />
        <input
          type="date"
          name="transactionDate"
          value={formData.transactionDate}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn btn-success" disabled={loading}>
          {loading ? "Adding..." : "+ Add"}
        </button>
      </div>
    </form>
  );
};

export default AddTransaction;