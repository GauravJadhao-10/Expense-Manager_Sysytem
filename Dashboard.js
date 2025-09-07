import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import SummaryCard from './SummaryCard';
import ExpensesChart from './ExpensesChart';

export default function Dashboard(){
  const [expenses, setExpenses] = useState([]);
  const api = process.env.REACT_APP_API || 'http://localhost:5000/api/expenses';

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(api);
      setExpenses(res.data);
    } catch (err) {
      console.error('Fetch error', err);
      // fallback: sample data
      setExpenses([
        { _id: 's1', title: 'Groceries', amount: 45, category: 'Food', date: new Date() },
        { _id: 's2', title: 'Taxi', amount: 12, category: 'Transport', date: new Date() },
        { _id: 's3', title: 'Subscription', amount: 9.99, category: 'Bills', date: new Date() },
      ]);
    }
  };

  const addExpense = (exp) => setExpenses(prev => [exp, ...prev]);
  const removeExpense = (id) => setExpenses(prev => prev.filter(e => e._id !== id));

  const total = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const monthly = expenses
    .filter(e => {
      const d = new Date(e.date);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((s, e) => s + Number(e.amount || 0), 0);

  return (
    <div className="container dashboard" id="dashboard">
      <div className="top-row">
        <SummaryCard title="Total" value={total.toFixed(2)} />
        <SummaryCard title="This Month" value={monthly.toFixed(2)} />
        <SummaryCard title="Transactions" value={expenses.length} />
      </div>

      <div className="mid-row">
        <ExpensesChart expenses={expenses} />
        <ExpenseForm onAdd={addExpense} api={api} />
      </div>

      <section id="list">
        <h2>Recent Expenses</h2>
        <ExpenseList expenses={expenses} onDelete={removeExpense} api={api} />
      </section>
    </div>
  );
}
