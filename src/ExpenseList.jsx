import { useEffect, useState } from "react";
import axios from "axios";

function ExpenseList() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/expenses")
      .then(res => setExpenses(res.data));
  }, []);

  const del = (id) => {
    axios.delete(`http://localhost:8080/api/expenses/${id}`)
      .then(() => setExpenses(expenses.filter(e => e.id !== id)));
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Amount</th>
          <th>Category</th>
          <th>Date</th>
          <th>❌</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map(e => (
          <tr key={e.id}>
            <td>{e.title}</td>
            <td>₹{e.amount}</td>
            <td>{e.category}</td>
            <td>{e.date}</td>
            <td>
              <button onClick={() => del(e.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ExpenseList;
