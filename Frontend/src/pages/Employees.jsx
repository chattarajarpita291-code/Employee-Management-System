import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import './Employees.css';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', department: '', salary: '' });
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEdit = (emp) => {
    setEditId(emp._id);
    setFormData({ name: emp.name, email: emp.email, department: emp.department, salary: emp.salary });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Kya tum sure ho ki is employee ko delete karna hai?")) {
      try {
        await axios.delete(`http://localhost:5000/api/employees/${id}`);
        setEmployees(employees.filter((emp) => emp._id !== id));
      } catch (error) {
        console.error("Delete error:", error);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/employees/${editId}`, formData);
        setEditId(null);
      } else {
        await axios.post('http://localhost:5000/api/employees/add', formData);
      }
      setFormData({ name: '', email: '', department: '', salary: '' });
      fetchEmployees();
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

  // Helper for Department Badges
  const getBadgeClass = (dept) => {
    const d = dept?.toLowerCase();
    if (d === 'it') return 'badge-it';
    if (d === 'hr') return 'badge-hr';
    if (d === 'sales') return 'badge-sales';
    return 'badge-default';
  };

  return (
    <Layout>
      <div className="employees-container">
        
        {/* FORM SECTION */}
        <div className="form-card">
          <h2>{editId ? "✏️ Edit Employee Details" : "➕ Add New Employee"}</h2>
          <form className="saas-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input className="saas-input" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Arpita Chattaraj" required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input className="saas-input" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="e.g. arpita@gmail.com" required />
            </div>
            <div className="form-group">
              <label>Department</label>
              <input className="saas-input" name="department" value={formData.department} onChange={handleChange} placeholder="e.g. IT, HR, Sales" required />
            </div>
            <div className="form-group">
              <label>Salary (₹)</label>
              <input className="saas-input" type="number" name="salary" value={formData.salary} onChange={handleChange} placeholder="e.g. 50000" required />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="submit" className="btn-primary">
                {editId ? "Update Record" : "Save Employee"}
              </button>
              {editId && (
                <button type="button" className="btn-secondary" onClick={() => { setEditId(null); setFormData({ name: '', email: '', department: '', salary: '' }); }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* TABLE SECTION */}
        <div className="table-card">
          <table className="saas-table">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp._id}>
                  <td style={{ fontWeight: '600', color: '#0f172a' }}>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>
                    <span className={`badge ${getBadgeClass(emp.department)}`}>
                      {emp.department}
                    </span>
                  </td>
                  <td style={{ fontWeight: '600' }}>₹{Number(emp.salary).toLocaleString('en-IN')}</td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-edit" onClick={() => handleEdit(emp)}>Edit ✏️</button>
                      <button className="btn-delete" onClick={() => handleDelete(emp._id)}>Delete 🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </Layout>
  );
}

export default Employees;