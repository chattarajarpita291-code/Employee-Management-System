import React, { useState } from 'react';
import Layout from '../components/Layout';

function Salary() {
  const [payroll] = useState([
    { id: 1, name: 'Arpita Chattaraj', dept: 'IT', baseSalary: 50000, bonus: 5000, status: 'Paid' },
    { id: 2, name: 'Rahul Sharma', dept: 'HR', baseSalary: 42000, bonus: 2000, status: 'Paid' },
    { id: 3, name: 'Priya Singh', dept: 'Sales', baseSalary: 38000, bonus: 4000, status: 'Pending' },
  ]);

  return (
    <Layout>
      <div style={{ padding: '30px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '25px' }}>
          <h1 style={{ margin: '0 0 5px 0', fontSize: '24px', color: '#0F172A' }}>💰 Payroll & Salary</h1>
          <p style={{ margin: 0, color: '#64748B' }}>Manage monthly compensation, bonuses, and pay slips.</p>
        </div>

        {/* Table Card */}
        <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #E2E8F0', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Employee</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Department</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Base Salary</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Net Total</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Payment Status</th>
                <th style={{ padding: '14px 20px', color: '#64748B', fontSize: '12px', textTransform: 'uppercase' }}>Payslip</th>
              </tr>
            </thead>
            <tbody>
              {payroll.map((item) => {
                const total = item.baseSalary + item.bonus;
                const isPaid = item.status === 'Paid';
                return (
                  <tr key={item.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '16px 20px', fontWeight: '600', color: '#0F172A' }}>{item.name}</td>
                    <td style={{ padding: '16px 20px', color: '#475569' }}>{item.dept}</td>
                    <td style={{ padding: '16px 20px', color: '#475569' }}>₹{item.baseSalary.toLocaleString('en-IN')}</td>
                    <td style={{ padding: '16px 20px', fontWeight: 'bold', color: '#0F172A' }}>₹{total.toLocaleString('en-IN')}</td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ 
                        background: isPaid ? '#DCFCE7' : '#FEF3C7', 
                        color: isPaid ? '#166534' : '#92400E', 
                        padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' 
                      }}>
                        {item.status}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <button style={{ background: '#F1F5F9', border: '1px solid #CBD5E1', color: '#334155', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                        Download 📄
                      </button>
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

export default Salary;