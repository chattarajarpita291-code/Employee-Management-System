import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
  e.preventDefault();
  setIsLoading(true);

  setTimeout(() => {
    setIsLoading(false);
    
    // 🔑 1. Save Login Session in LocalStorage
    localStorage.setItem('isAuth', 'true');
    
    alert('Login Successful! Welcome Back 🎉');
    
    // 🚀 2. Redirect to Dashboard
    navigate('/dashboard'); 
  }, 1000);
};
  return (
    <div className="login-container">
      <div className="login-card">
        
        {/* Brand & Header */}
        <div className="login-header">
          <div className="login-brand">🏢</div>
          <h2>Welcome Back</h2>
          <p>Sign in to access your Admin Dashboard</p>
        </div>

        {/* Form */}
        <form className="login-form" onSubmit={handleLogin}>
          
          {/* Email Input */}
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              className="login-input"
              placeholder="admin@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Input */}
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="login-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '🙈'}
              </button>
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="form-actions">
            <label className="remember-me">
              <input type="checkbox" defaultChecked />
              Remember me
            </label>
            <a href="#forgot" onClick={(e) => e.preventDefault()} className="forgot-link">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-login" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="login-footer">
          Employee Management System &copy; {new Date().getFullYear()}
        </div>

      </div>
    </div>
  );
}

export default Login;