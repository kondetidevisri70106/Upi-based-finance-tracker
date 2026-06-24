import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { transactionAPI, budgetAPI } from '../../api/api';
import AddTransaction from '../Transaction/AddTransaction';
import TransactionList from '../Transaction/TransactionList';
import AddBudget from '../Budget/AddBudget';
import BudgetList from '../Budget/BudgetList';

const Dashboard = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalBalance, setTotalBalance] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [transactionsRes, budgetsRes] = await Promise.all([
        transactionAPI.getAll(),
        budgetAPI.getAll(),
      ]);
      setTransactions(transactionsRes.data);
      setBudgets(budgetsRes.data);
      calculateSummary(transactionsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateSummary = (transactions) => {
    let income = 0;
    let expense = 0;
    transactions.forEach((t) => {
      if (t.type === 'INCOME') {
        income += t.amount;
      } else if (t.type === 'EXPENSE') {
        expense += t.amount;
      }
    });
    setTotalIncome(income);
    setTotalExpense(expense);
    setTotalBalance(income - expense);
  };

  const handleTransactionAdded = () => {
    fetchData();
  };

  const handleBudgetAdded = () => {
    fetchData();
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '30px' }}>
        Welcome, {user?.email}!
      </h1>

      {/* Summary Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px', 
        marginBottom: '30px' 
      }}>
        <div className="card" style={{ background: '#48bb78', color: 'white', textAlign: 'center' }}>
          <h3>Total Balance</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>
            ₹{totalBalance.toFixed(2)}
          </p>
        </div>
        <div className="card" style={{ background: '#4299e1', color: 'white', textAlign: 'center' }}>
          <h3>Total Income</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>
            ₹{totalIncome.toFixed(2)}
          </p>
        </div>
        <div className="card" style={{ background: '#fc8181', color: 'white', textAlign: 'center' }}>
          <h3>Total Expense</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>
            ₹{totalExpense.toFixed(2)}
          </p>
        </div>
        <div className="card" style={{ background: '#ed8936', color: 'white', textAlign: 'center' }}>
          <h3>Transactions</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>
            {transactions.length}
          </p>
        </div>
      </div>

      {/* Transactions Section */}
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>💳 Transactions</h2>
        <AddTransaction onTransactionAdded={handleTransactionAdded} />
        <TransactionList 
          transactions={transactions} 
          onTransactionDeleted={fetchData}
        />
      </div>

      {/* Budgets Section */}
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>📊 Budgets</h2>
        <AddBudget onBudgetAdded={handleBudgetAdded} />
        <BudgetList 
          budgets={budgets} 
          onBudgetDeleted={fetchData}
        />
      </div>
    </div>
  );
};

export default Dashboard;