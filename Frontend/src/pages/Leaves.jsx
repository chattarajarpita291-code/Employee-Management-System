import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';

function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Sick Leave',
    duration: '',
    reason: ''
  });

  // 1. Fetch Leaves from Backend
  const fetchLeaves = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/leaves');
      setLeaves(res.data);
    } catch (err) {
      console.error("Leaves fetch error:", err);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  // 2. Handle Form Inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Apply New Leave Request
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/leaves', formData);
      alert('Leave Request Submitted Successfully! 🎉');
      setFormData({ name: '', type: 'Sick Leave', duration: '', reason: '' });
      fetchLeaves(); // Refresh Table
    } catch (err) {
      console.error("Submit Leave Error:", err);
    }
  };

  // 4. Approve / Reject Leave
  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/leaves/${id}`, { status: newStatus });
      fetchLeaves(); // Real-time Update Database Se
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  return (
    <Layout>
      <div style={{ padding: '30px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '25px' }}>
          <h1 style={{ margin: '0 0 5px 0', fontSize: '24px', color: '#0F172A' }}>🏖️ Leave Requests</h1>
          <p style={{ margin: 0, color: '#64748B' }}>Approve, track, and manage employee leave applications.</p>
        </div>

        {/* APPLY LEAVE FORM */}
        <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#0F172A' }}>➕ Apply Leave Request</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', alignItems: 'end' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '5px' }}>Employee Name</label>
              <input style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Arpita Chattaraj" required />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '5px' }}>Leave Type</label>
              <select style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#fff' }} name="type" value={formData.type} onChange={handleChange}>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Casual Leave">Casual Leave</option>
                <option value="Earned Leave">Earned Leave</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '5px' }}>Duration</label>
              <input style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g. 2 Days" required />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '5px' }}>Reason</label>
              <input style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} name="reason" value={formData.reason} onChange={handleChange} placeholder="e.g. Personal Work" required />
            </div>

            <div>
              <button type="submit" style={{ backgroundColor: '#4F46E5', color: 'white', padding: '10px', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', width: '100%' }}>
                Submit Request
              </button>
            </div>
          </form>
        </div>

        {/* LEAVE TABLE FROM MONGODB */}
        <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #E2E8F0', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Employee</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Leave Type</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Duration</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Reason</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.length > 0 ? (
                leaves.map((item) => (
                  <tr key={item._id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '16px 20px', fontWeight: '600', color: '#0F172A' }}>{item.name}</td>
                    <td style={{ padding: '16px 20px', color: '#475569' }}>{item.type}</td>
                    <td style={{ padding: '16px 20px', color: '#475569' }}>{item.duration}</td>
                    <td style={{ padding: '16px 20px', color: '#64748B' }}>{item.reason}</td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ 
                        background: item.status === 'Approved' ? '#DCFCE7' : item.status === 'Rejected' ? '#FEE2E2' : '#FEF3C7',
                        color: item.status === 'Approved' ? '#166534' : item.status === 'Rejected' ? '#991B1B' : '#92400E',
                        padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold'
                      }}>
                        {item.status}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      {item.status === 'Pending' ? (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button onClick={() => handleStatusChange(item._id, 'Approved')} style={{ background: '#16A34A', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                            Approve ✓
                          </button>
                          <button onClick={() => handleStatusChange(item._id, 'Rejected')} style={{ background: '#DC2626', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                            Reject ✗
                          </button>
                        </div>
                      ) : (
                        <span style={{ color: '#94A3B8', fontSize: '13px', fontWeight: '500' }}>Done</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '24px', color: '#64748B' }}>
                    Koi leave request nahi hai abhi!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </Layout>
  );
}

export default Leaves;