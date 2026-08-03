import React, { useState } from 'react';
import Layout from '../components/Layout';

function Attendance() {
  // Dummy data for SaaS Look (Baad me Backend API se connect kar sakti ho)
  const [attendanceData] = useState([
    { id: 1, name: 'Arpita Chattaraj', dept: 'IT', checkIn: '09:15 AM', status: 'Present' },
    { id: 2, name: 'Rahul Sharma', dept: 'HR', checkIn: '09:45 AM', status: 'Late' },
    { id: 3, name: 'Priya Singh', dept: 'Sales', checkIn: '-', status: 'Absent' },
    { id: 4, name: 'Amit Verma', dept: 'IT', checkIn: '09:00 AM', status: 'Present' },
  ]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Present': return { bg: '#DCFCE7', color: '#166534' };
      case 'Late': return { bg: '#FEF9C3', color: '#854D0E' };
      case 'Absent': return { bg: '#FEE2E2', color: '#991B1B' };
      default: return { bg: '#F3F4F6', color: '#374151' };
    }
  };

  return (
    <Layout>
      <div style={{ padding: '30px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '25px' }}>
          <h1 style={{ margin: '0 0 5px 0', fontSize: '24px', color: '#0F172A' }}>📅 Attendance Management</h1>
          <p style={{ margin: 0, color: '#64748B' }}>Track real-time employee check-ins and daily status.</p>
        </div>

        {/* Top Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', marginBottom: '30px' }}>
          <div style={{ background: '#fff', padding: '18px', borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <span style={{ color: '#64748B', fontSize: '13px', fontWeight: 'bold' }}>TOTAL PRESENT</span>
            <h2 style={{ margin: '5px 0 0 0', color: '#16A34A', fontSize: '24px' }}>18 / 20</h2>
          </div>
          <div style={{ background: '#fff', padding: '18px', borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <span style={{ color: '#64748B', fontSize: '13px', fontWeight: 'bold' }}>LATE ARRIVALS</span>
            <h2 style={{ margin: '5px 0 0 0', color: '#CA8A04', fontSize: '24px' }}>2</h2>
          </div>
          <div style={{ background: '#fff', padding: '18px', borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <span style={{ color: '#64748B', fontSize: '13px', fontWeight: 'bold' }}>ON LEAVE</span>
            <h2 style={{ margin: '5px 0 0 0', color: '#2563EB', fontSize: '24px' }}>1</h2>
          </div>
        </div>

        {/* Attendance Table */}
        <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #E2E8F0', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Employee</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Department</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Check-In Time</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((row) => {
                const style = getStatusBadge(row.status);
                return (
                  <tr key={row.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '16px 20px', fontWeight: '600', color: '#0F172A' }}>{row.name}</td>
                    <td style={{ padding: '16px 20px', color: '#475569' }}>{row.dept}</td>
                    <td style={{ padding: '16px 20px', color: '#475569' }}>{row.checkIn}</td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ background: style.bg, color: style.color, padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>
    </Layout>
  );
}

export default Attendance;