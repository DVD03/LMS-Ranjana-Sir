import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_CONFIG from '../../config/api';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, ArrowRight, BarChart3, Users, CalendarCheck } from 'lucide-react';
import logo from '../../assets/logo.png';
import './LoginPage.css';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_CONFIG.API_URL}/admin/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Store token and user data
        localStorage.setItem('adminToken', data.data.token);
        localStorage.setItem('user', JSON.stringify(data.data.user));
        localStorage.setItem('userType', data.data.user.type);
        
        // Navigate to dashboard
        navigate('/admin/Dashboard');
      } else {
        setError(data.message || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <aside className="login-brand">
        <div className="login-brand-top">
          <div className="login-brand-logo">
            <img src={logo} alt="Educo Institute" />
          </div>
          <span className="login-brand-name">EDUCO INSTITUTE</span>
        </div>

        <div className="login-brand-body">
          <span className="login-brand-chip">
            <ShieldCheck size={14} /> Staff &amp; Admin Portal
          </span>
          <h2>Run your institute from one calm, clear workspace.</h2>
          <p>Students, classes, exams, payments and staff - all organised in one place.</p>

          <ul className="login-brand-points">
            <li><span><Users size={16} /></span>Student admissions &amp; records</li>
            <li><span><CalendarCheck size={16} /></span>Classes, attendance &amp; exams</li>
            <li><span><BarChart3 size={16} /></span>Payments, income &amp; reports</li>
          </ul>
        </div>

        <p className="login-brand-foot">&copy; {new Date().getFullYear()} EDUCO INSTITUTE. All rights reserved.</p>
        <div className="login-brand-glow" aria-hidden="true" />
      </aside>

      <main className="login-panel">
        <div className="login-container">
          <div className="login-header">
            <span className="login-eyebrow">Welcome back</span>
            <h1>Sign in to your dashboard</h1>
            <p>Use the email and password provided by your administrator.</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && <div className="error-message" role="alert">{error}</div>}

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <div className="login-input-wrap">
                <Mail size={18} className="login-input-icon" aria-hidden="true" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="login-input-wrap">
                <Lock size={18} className="login-input-icon" aria-hidden="true" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="login-toggle-pass"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? (
                <><span className="login-spinner" aria-hidden="true" /> Signing in...</>
              ) : (
                <>Sign in <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="login-help">Trouble signing in? Contact your system administrator.</p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
