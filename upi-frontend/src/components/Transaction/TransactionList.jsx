import React from "react";
import { transactionAPI } from "../../api/api";

const TransactionList = ({ transactions, onTransactionDeleted }) => {
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      try {
        await transactionAPI.delete(id);
        onTransactionDeleted();
      } catch (error) {
        console.error("Error deleting transaction:", error);
        alert("Error deleting transaction: " + (error.response?.data?.message || error.message));
      }
    }
  };

  if (transactions.length === 0) {
    return <p style={{ textAlign: "center", color: "#718096", padding: "20px" }}>No transactions found</p>;
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Category</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.transactionId}>
              <td>{transaction.transactionDate}</td>
              <td>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: "20px",
                    background: transaction.type === "INCOME" ? "#48bb78" : "#fc8181",
                    color: "white",
                    fontSize: "12px",
                    fontWeight: "600",
                  }}
                >
                  {transaction.type}
                </span>
              </td>
              <td>{transaction.category}</td>
              <td>{transaction.description || "-"}</td>
              <td
                style={{
                  color: transaction.type === "INCOME" ? "#48bb78" : "#fc8181",
                  fontWeight: "bold",
                }}
              >
                ₹{transaction.amount.toFixed(2)}
              </td>
              <td>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(transaction.transactionId)}
                  style={{ padding: "5px 12px", fontSize: "12px" }}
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

export default TransactionList;