import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, Eye, EyeOff, Shield } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [mfaCode, setMfaCode] = useState('');
  const [showMfa, setShowMfa] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email === 'admin@smartcomm.com' && password === 'admin123') {
        setShowMfa(true);
      } else {
        setError('Invalid email or password');
      }
      setLoading(false);
    }, 800);
  };

  const handleMfaVerify = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (mfaCode === '123456' || mfaCode.length === 6) {
        login(email, password);
        navigate('/dashboard');
      } else {
        setError('Invalid verification code');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="login-bg-shape shape-1"></div>
        <div className="login-bg-shape shape-2"></div>
        <div className="login-bg-shape shape-3"></div>
      </div>

      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo">
              <Zap size={40} className="logo-icon" />
              <h1>SmartComm EMS</h1>
              <p>Energy Management System</p>
            </div>
          </div>

          {!showMfa ? (
            <form className="login-form" onSubmit={handleLogin}>
              <h2>Sign In</h2>
              <p className="login-subtitle">Enter your credentials to access the system</p>

              {error && <div className="login-error">{error}</div>}

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@smartcomm.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="password-input">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    className="form-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-link">Forgot password?</a>
              </div>

              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>

              <div className="login-footer-text">
                <p>Demo credentials: admin@smartcomm.com / admin123</p>
              </div>
            </form>
          ) : (
            <form className="login-form mfa-form" onSubmit={handleMfaVerify}>
              <div className="mfa-icon">
                <Shield size={48} />
              </div>
              <h2>Multi-Factor Authentication</h2>
              <p className="login-subtitle">
                Enter the 6-digit verification code sent to your email and phone
              </p>

              {error && <div className="login-error">{error}</div>}

              <div className="form-group">
                <label htmlFor="mfaCode">Verification Code</label>
                <input
                  type="text"
                  id="mfaCode"
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  maxLength={6}
                  className="form-input mfa-input"
                  required
                />
              </div>

              <button type="submit" className="login-btn" disabled={loading || mfaCode.length < 6}>
                {loading ? 'Verifying...' : 'Verify & Sign In'}
              </button>

              <button type="button" className="link-btn" onClick={() => { setShowMfa(false); setError(''); }}>
                Back to login
              </button>

              <div className="login-footer-text">
                <p>Demo code: Any 6 digits (e.g., 123456)</p>
              </div>
            </form>
          )}
        </div>

        <div className="login-features">
          <h3>Features</h3>
          <ul>
            <li>⚡ Real-time Energy Monitoring</li>
            <li>📊 Advanced Analytics & Reports</li>
            <li>🏭 Web SCADA Integration</li>
            <li>🔔 Smart Alarm Management</li>
            <li>📈 Trend Analysis & Forecasting</li>
            <li>👥 Multi-user Access Control</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
