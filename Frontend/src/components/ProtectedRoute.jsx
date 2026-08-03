import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  // Check karo ki user logged in hai ya nahi
  const isAuthenticated = localStorage.getItem('isAuth') === 'true';

  if (!isAuthenticated) {
    // Agar logged in nahi hai, toh seedha Login page par redirect kar do
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;