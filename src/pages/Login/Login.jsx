import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApplicationContext } from '../../context/ApplicationContext';
import { useToast } from '../../context/ToastContext';
import { Eye, EyeOff } from 'lucide-react';
import { isValidEmail, isValidPassword } from '../../utils/helpers';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const { login, loginWithGoogle } = useAuth();
  const { submitApplication } = useApplicationContext();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';
  const pendingApplication = location.state?.pendingApplication;

  const validate = () => {
    const newErrors = {};
    if (!isValidEmail(email)) newErrors.email = 'Please enter a valid email address';
    if (!isValidPassword(password)) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 900));
    const result = login(email, password);
    if (result.success) {
      if (pendingApplication) {
        submitApplication(pendingApplication.jobId, pendingApplication.responses, 'Quiz Submission');
        addToast('Welcome back! Your application has been submitted.', 'success');
        navigate('/applications', { replace: true });
      } else {
        addToast('Welcome back to HireFlow AI!', 'success');
        navigate(from, { replace: true });
      }
    }
    setIsSubmitting(false);
  };

  const handleGoogleLogin = () => {
    const result = loginWithGoogle();
    if (result.success) {
      if (pendingApplication) {
        submitApplication(pendingApplication.jobId, pendingApplication.responses, 'Quiz Submission');
        addToast('Signed in with Google! Application submitted.', 'success');
        navigate('/applications', { replace: true });
      } else {
        addToast('Successfully signed in with Google', 'success');
        navigate(from, { replace: true });
      }
    }
  };

  return (
    <div className="sl-page">
      {/* ── Background blobs ── */}
      <div className="sl-blob sl-blob--1" />
      <div className="sl-blob sl-blob--2" />

      {/* ── Card ── */}
      <div className="sl-card">

        {/* Logo */}
        <div className="sl-logo" onClick={() => navigate('/')}>
          <div className="sl-logo__icon">⚡</div>
          <span className="sl-logo__text">HireFlow <strong>AI</strong></span>
        </div>

        {/* Heading */}
        <h1 className="sl-title">Welcome Back</h1>
        <p className="sl-subtitle">
          {pendingApplication
            ? 'Sign in to submit your application'
            : 'Sign in with your HireFlow AI account'}
        </p>

        {pendingApplication && (
          <div className="sl-notice">
            Your quiz responses are saved. Sign in to complete your application.
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="sl-form" noValidate>

          {/* Email */}
          <div className="sl-field">
            <label className="sl-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              className={`sl-input ${errors.email ? 'sl-input--error' : ''}`}
              placeholder="Enter your email here"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })); }}
              autoComplete="email"
            />
            {errors.email && <p className="sl-error">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="sl-field">
            <label className="sl-label" htmlFor="login-password">Password</label>
            <div className="sl-input-pw">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className={`sl-input ${errors.password ? 'sl-input--error' : ''}`}
                placeholder="Enter your password here"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })); }}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="sl-pw-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="sl-error">{errors.password}</p>}
          </div>

          {/* Remember / Forgot */}
          <div className="sl-row">
            <label className="sl-remember">
              <input
                type="checkbox"
                className="sl-checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Remember</span>
            </label>
            <button type="button" className="sl-forgot">Forgot Password?</button>
          </div>

          {/* Submit */}
          <button
            id="login-submit-btn"
            type="submit"
            className="sl-submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? <span className="sl-spinner" />
              : 'Sign in'
            }
          </button>
        </form>

        {/* Footer */}
        <p className="sl-footer">
          Don't have an account?{' '}
          <Link
            to="/register"
            state={pendingApplication ? { pendingApplication } : undefined}
            className="sl-link"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
