import { useEffect, useState } from "react";
import API from "../services/api";
import DashboardCards from "../components/DashboardCards";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    API.get("/expenses").then((res) => setExpenses(res.data)).catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: 12 }}>
      <h2>Dashboard</h2>
      <DashboardCards expenses={expenses} />
      <h3>Recent</h3>
      {expenses.slice(0, 5).map((e) => (
        <div key={e._id} style={{ padding: 8, borderBottom: "1px solid #eee" }}>
          <strong>{e.title}</strong> — ₹{e.amount}
        </div>
      ))}
    </div>
  );
}
