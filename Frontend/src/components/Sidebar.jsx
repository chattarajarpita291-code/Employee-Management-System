import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>🏢 EmployeeMS</h2>

      <ul>

        <li>
          <Link to="/dashboard">🏠 Dashboard</Link>
        </li>

        <li>
          <Link to="/employees">👨 Employees</Link>
        </li>

        <li>
          <Link to="/attendance">📅 Attendance</Link>
        </li>

        <li>
          <Link to="/salary">💰 Salary</Link>
        </li>

        <li>
          <Link to="/leaves">🏖 Leaves</Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;