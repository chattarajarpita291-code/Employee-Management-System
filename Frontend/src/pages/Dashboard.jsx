import Layout from "../components/Layout";
import "./Dashboard.css";

function Dashboard() {
  const cards = [
    {
      title: "Employees",
      value: 120,
      icon: "👨",
    },
    {
      title: "Attendance",
      value: "95%",
      icon: "📅",
    },
    {
      title: "Salary",
      value: "Paid",
      icon: "💰",
    },
    {
      title: "Leaves",
      value: 12,
      icon: "🏖",
    },
  ];

  return (
    <Layout>
      <div className="dashboard">

        <h1>👋 Welcome Back, Admin</h1>
        <p>Have a productive day!</p>

        <div className="cards">

          {cards.map((card, index) => (
            <div className="card" key={index}>

              <h2>{card.icon}</h2>

              <h3>{card.title}</h3>

              <p>{card.value}</p>

            </div>
          ))}

        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;