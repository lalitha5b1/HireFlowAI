import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApplicationContext } from '../../context/ApplicationContext';
import { useToast } from '../../context/ToastContext';
import { Mail, Lock, User, Target, ArrowRight, Globe, Eye, EyeOff } from 'lucide-react';
import { isValidEmail, isValidPassword } from '../../utils/helpers';
import './Register.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const { register, loginWithGoogle } = useAuth();
  const { submitApplication } = useApplicationContext();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const pendingApplication = location.state?.pendingApplication;

  const validate = () => {
    const newErrors = {};
    if (!name.trim() || name.trim().length < 2) newErrors.name = 'Please enter your full name';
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
    const result = register(email, password, name);
    if (result.success) {
      if (pendingApplication) {
        submitApplication(pendingApplication.jobId, pendingApplication.responses, 'Quiz Submission');
        addToast('Account created! Your application has been submitted.', 'success');
        navigate('/applications', { replace: true });
      } else {
        addToast('Welcome to HireFlow AI! Your account is ready.', 'success');
        navigate('/dashboard', { replace: true });
      }
    }
    setIsSubmitting(false);
  };

  const handleGoogleSignUp = () => {
    const result = loginWithGoogle();
    if (result.success) {
      if (pendingApplication) {
        submitApplication(pendingApplication.jobId, pendingApplication.responses, 'Quiz Submission');
        addToast('Signed up with Google! Application submitted.', 'success');
        navigate('/applications', { replace: true });
      } else {
        addToast('Successfully signed up with Google', 'success');
        navigate('/dashboard', { replace: true });
      }
    }
  };

  const passwordStrength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthColors = ['', '#ef4444', '#f97316', '#10b981'];
  const strengthLabels = ['', 'Weak', 'Good', 'Strong'];

  return (
    <div className="register-page">
      <div className="register-card animate-scale-in">
        <div className="register-card__header">
          <div className="register-card__logo">
            <Target size={30} strokeWidth={2.5} />
          </div>
          <h1 className="register-card__title">Create Account</h1>
          <p className="register-card__subtitle">
            {pendingApplication ? 'Create an account to submit your application' : 'Join thousands of job seekers today'}
          </p>
        </div>

        {pendingApplication && (
          <div className="register-card__pending-notice">
            Your quiz responses are saved. Create an account to complete your application.
          </div>
        )}

        <form onSubmit={handleSubmit} className="register-card__form" noValidate>
          <div className="register-card__field">
            <label className="register-card__label" htmlFor="name">Full Name</label>
            <div className={`register-card__input-wrapper ${errors.name ? 'register-card__input-wrapper--error' : ''}`}>
              <User size={18} className="register-card__input-icon" />
              <input
                id="name"
                type="text"
                className="register-card__input"
                placeholder="John Doe"
                value={name}
                onChange={(e) => { setName(e.target.value); setErrors(p => ({ ...p, name: '' })); }}
                autoComplete="name"
              />
            </div>
            {errors.name && <p className="register-card__error animate-shake">{errors.name}</p>}
          </div>

          <div className="register-card__field">
            <label className="register-card__label" htmlFor="reg-email">Email Address</label>
            <div className={`register-card__input-wrapper ${errors.email ? 'register-card__input-wrapper--error' : ''}`}>
              <Mail size={18} className="register-card__input-icon" />
              <input
                id="reg-email"
                type="email"
                className="register-card__input"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })); }}
                autoComplete="email"
              />
            </div>
            {errors.email && <p className="register-card__error animate-shake">{errors.email}</p>}
          </div>

          <div className="register-card__field">
            <label className="register-card__label" htmlFor="reg-password">Password</label>
            <div className={`register-card__input-wrapper ${errors.password ? 'register-card__input-wrapper--error' : ''}`}>
              <Lock size={18} className="register-card__input-icon" />
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                className="register-card__input"
                placeholder="Min. 6 characters"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })); }}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="register-card__toggle-pw"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {password && (
              <div className="register-card__strength">
                <div className="register-card__strength-bars">
                  {[1, 2, 3].map(level => (
                    <div
                      key={level}
                      className="register-card__strength-bar"
                      style={{ background: passwordStrength >= level ? strengthColors[passwordStrength] : '#e5e7eb' }}
                    />
                  ))}
                </div>
                <span style={{ color: strengthColors[passwordStrength], fontSize: '0.75rem', fontWeight: 700 }}>
                  {strengthLabels[passwordStrength]}
                </span>
              </div>
            )}
            {errors.password && <p className="register-card__error animate-shake">{errors.password}</p>}
          </div>

          <button type="submit" className="register-card__submit-btn" disabled={isSubmitting}>
            {isSubmitting
              ? <div className="register-card__spinner" />
              : <><span>Get Started</span><ArrowRight size={18} /></>
            }
          </button>
        </form>

        <div className="register-card__divider">OR SIGN UP WITH</div>

        <button onClick={handleGoogleSignUp} className="register-card__google-btn" type="button">
          <Globe size={20} />
          <span>Continue with Google</span>
        </button>

        <p className="register-card__footer">
          Already have an account?{' '}
          <Link to="/login" state={pendingApplication ? { pendingApplication } : undefined} className="register-card__link">
            Sign In here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
