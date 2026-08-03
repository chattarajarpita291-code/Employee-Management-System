import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Salary from "./pages/Salary";
import Leaves from "./pages/Leaves";
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/employees" element={<Employees />} />

      <Route path="/attendance" element={<Attendance />} />

      <Route path="/salary" element={<Salary />} />

      <Route path="/leaves" element={<Leaves />} />
      
    </Routes>
  );
}

export default App;