import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalSalary: 0,
    departments: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/employees/stats");
        setStats(res.data);
      } catch (err) {
        console.error("Dashboard stats fetch karne me error:", err);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    { title: "Total Employees", value: stats.totalEmployees, icon: "👨‍💼" },
    { title: "Total Payroll", value: `₹${stats.totalSalary.toLocaleString("en-IN")}`, icon: "💰" },
    { title: "Departments", value: stats.departments, icon: "🏢" },
    { title: "Status", value: "Active ⚡", icon: "🟢" },
  ];

  return (
    <Layout>
      <div style={{ padding: "30px" }}>
        <h1>👋 Welcome Back, Admin</h1>
        <p style={{ color: "#666" }}>Here is your quick summary overview:</p>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap" }}>
          {cards.map((card, index) => (
            <div
              key={index}
              style={{
                flex: "1 1 200px",
                background: "#ffffff",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                border: "1px solid #eee",
              }}
            >
              <h2 style={{ margin: "0 0 10px 0", fontSize: "30px" }}>{card.icon}</h2>
              <h3 style={{ margin: 0, color: "#555", fontSize: "16px" }}>{card.title}</h3>
              <p style={{ margin: "10px 0 0 0", fontSize: "24px", fontWeight: "bold" }}>{card.value}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;