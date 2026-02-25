import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Expense({ token, userId }) {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);
  const [form, setForm] = useState({ name: '', amount: 0, category: 'Food', date: '' });

  const fetchExpenses = async () => {
    const res = await axios.get(`http://localhost:8080/api/expenses?userId=${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setExpenses(res.data);
    const totalAmount = res.data.reduce((sum, exp) => sum + exp.amount, 0);
    setTotal(totalAmount);
  };

  useEffect(() => {
    if (userId) fetchExpenses();
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:8080/api/expenses', { ...form, userId }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setForm({ name: '', amount: 0, category: 'Food', date: '' });
    fetchExpenses();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8080/api/expenses/${id}?userId=${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchExpenses();
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4">
          <div className="card text-white bg-success">
            <div className="card-body">
              <h5>Total Spent</h5>
              <h2>₹{total.toFixed(2)}</h2>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card mt-4">
        <div className="card-header">
          <h5>Add Expense</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-3">
              <input className="form-control" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="col-md-2">
              <input type="number" className="form-control" placeholder="Amount" value={form.amount} onChange={e => setForm({...form, amount: parseFloat(e.target.value)})} required />
            </div>
            <div className="col-md-3">
              <select className="form-control" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                <option>Food</option><option>Transport</option><option>Entertainment</option><option>Other</option>
              </select>
            </div>
            <div className="col-md-2">
              <input type="date" className="form-control" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">Add</button>
            </div>
          </form>
        </div>
      </div>

      <div className="card mt-4">
        <div className="card-header">
          <h5>Your Expenses ({expenses.length})</h5>
        </div>
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-dark">
              <tr><th>Name</th><th>Amount</th><th>Category</th><th>Date</th><th>Action</th></tr>
            </thead>
            <tbody>
              {expenses.map(exp => (
                <tr key={exp.id}>
                  <td>{exp.name}</td>
                  <td>₹{exp.amount}</td>
                  <td>{exp.category}</td>
                  <td>{exp.date}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(exp.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Expense;
