import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: '🧠',
      title: 'AI Resume Analyzer',
      desc: 'Upload your resume and get instant AI-powered feedback, skill gap analysis, and keyword optimization to beat ATS filters.',
      color: '#6366f1',
      bg: 'rgba(99,102,241,0.08)',
    },
    {
      icon: '🎯',
      title: 'Smart Job Matching',
      desc: 'Our AI scans thousands of live job listings and surfaces roles that truly match your skills, experience, and career goals.',
      color: '#0ea5e9',
      bg: 'rgba(14,165,233,0.08)',
    },
    {
      icon: '📊',
      title: 'Application Tracker',
      desc: 'Manage every application in one visual dashboard — track status, follow-ups, interviews, and outcomes effortlessly.',
      color: '#10b981',
      bg: 'rgba(16,185,129,0.08)',
    },
    {
      icon: '💼',
      title: 'Saved Jobs & Alerts',
      desc: 'Bookmark your favourite roles, set smart job alerts, and never miss an opportunity that fits your profile.',
      color: '#f59e0b',
      bg: 'rgba(245,158,11,0.08)',
    },
    {
      icon: '📝',
      title: 'Interview Prep',
      desc: 'Practice with AI-generated interview questions tailored to the job description and your unique background.',
      color: '#ec4899',
      bg: 'rgba(236,72,153,0.08)',
    },
    {
      icon: '🚀',
      title: 'One-Click Apply',
      desc: 'Apply to curated roles instantly with your pre-filled profile, cover letter templates, and saved documents.',
      color: '#8b5cf6',
      bg: 'rgba(139,92,246,0.08)',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Active Job Seekers' },
    { number: '12K+', label: 'Jobs Tracked Monthly' },
    { number: '94%', label: 'Resume Score Improvement' },
    { number: '3x', label: 'Faster Hiring Rate' },
  ];

  const steps = [
    { step: '01', title: 'Create Your Profile', desc: 'Sign up and upload your resume to get started in under 2 minutes.' },
    { step: '02', title: 'Analyze & Optimize', desc: 'Get your AI resume score, keyword suggestions, and role matches.' },
    { step: '03', title: 'Apply & Track', desc: 'Apply to matched jobs and track every application on your dashboard.' },
  ];

  return (
    <div className="landing">
      {/* ─── NAVBAR ─── */}
      <nav className={`landing-nav ${scrolled ? 'landing-nav--scrolled' : ''}`}>
        <div className="landing-nav__inner">
          <div className="landing-nav__logo" onClick={() => navigate('/')}>
            <span className="landing-nav__logo-icon">⚡</span>
            <span className="landing-nav__logo-text">HireFlow <span>AI</span></span>
          </div>

          <div className={`landing-nav__links ${mobileMenuOpen ? 'landing-nav__links--open' : ''}`}>
            <a href="#features" className="landing-nav__link" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#how-it-works" className="landing-nav__link" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
            <a href="#stats" className="landing-nav__link" onClick={() => setMobileMenuOpen(false)}>Why Us</a>
          </div>

          <div className="landing-nav__actions">
            <button
              id="nav-signin-btn"
              className="landing-nav__signin"
              onClick={() => navigate('/login')}
            >
              Sign In
            </button>
            <button
              id="nav-signup-btn"
              className="landing-nav__signup"
              onClick={() => navigate('/register')}
            >
              Get Started Free
            </button>
          </div>

          <button
            className="landing-nav__hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={mobileMenuOpen ? 'open' : ''} />
            <span className={mobileMenuOpen ? 'open' : ''} />
            <span className={mobileMenuOpen ? 'open' : ''} />
          </button>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="landing-hero">
        <div className="landing-hero__glow landing-hero__glow--1" />
        <div className="landing-hero__glow landing-hero__glow--2" />
        <div className="landing-hero__glow landing-hero__glow--3" />

        <div className="landing-hero__content animate-slide-up">
          <div className="landing-hero__badge">
            <span>✨</span> AI-Powered Career Platform
          </div>

          <h1 className="landing-hero__title">
            Land Your Dream Job
            <span className="landing-hero__title-gradient"> Faster with AI</span>
          </h1>

          <p className="landing-hero__subtitle">
            HireFlow AI supercharges your job search with intelligent resume analysis,
            smart job matching, and a unified dashboard to track every application —
            all powered by cutting-edge AI.
          </p>

          <div className="landing-hero__cta">
            <button
              id="hero-signup-btn"
              className="landing-btn landing-btn--primary"
              onClick={() => navigate('/register')}
            >
              Start for Free →
            </button>
            <button
              id="hero-signin-btn"
              className="landing-btn landing-btn--ghost"
              onClick={() => navigate('/login')}
            >
              Sign In to Dashboard
            </button>
          </div>

          <p className="landing-hero__note">
            🔒 No credit card required · Free forever plan available
          </p>
        </div>

        {/* Floating Dashboard Preview Card */}
        <div className="landing-hero__preview animate-scale-in delay-300">
          <div className="preview-card">
            <div className="preview-card__header">
              <div className="preview-dot preview-dot--red" />
              <div className="preview-dot preview-dot--yellow" />
              <div className="preview-dot preview-dot--green" />
              <span className="preview-card__title">HireFlow Dashboard</span>
            </div>
            <div className="preview-card__body">
              <div className="preview-stat">
                <span className="preview-stat__num" style={{ color: '#6366f1' }}>24</span>
                <span className="preview-stat__label">Applications</span>
              </div>
              <div className="preview-stat">
                <span className="preview-stat__num" style={{ color: '#10b981' }}>8</span>
                <span className="preview-stat__label">Interviews</span>
              </div>
              <div className="preview-stat">
                <span className="preview-stat__num" style={{ color: '#f59e0b' }}>92%</span>
                <span className="preview-stat__label">Resume Score</span>
              </div>
            </div>
            <div className="preview-card__bar-row">
              <div className="preview-bar" style={{ width: '85%', background: '#6366f1' }} />
              <div className="preview-bar" style={{ width: '60%', background: '#10b981' }} />
              <div className="preview-bar" style={{ width: '40%', background: '#f59e0b' }} />
            </div>
            <div className="preview-card__jobs">
              {['Software Engineer @ Google', 'UX Designer @ Figma', 'PM @ Notion'].map((j, i) => (
                <div key={i} className="preview-job">
                  <span className="preview-job__dot" />
                  <span>{j}</span>
                  <span className="preview-job__tag">{['Applied', 'Saved', 'Interview'][i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section id="stats" className="landing-stats">
        <div className="landing-stats__inner">
          {stats.map((s, i) => (
            <div key={i} className="landing-stat-item animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
              <span className="landing-stat-item__number">{s.number}</span>
              <span className="landing-stat-item__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="features" className="landing-features">
        <div className="landing-section-header animate-slide-up">
          <span className="landing-section-tag">Features</span>
          <h2 className="landing-section-title">Everything You Need to Get Hired</h2>
          <p className="landing-section-sub">
            From resume optimization to offer tracking — HireFlow AI is your complete career co-pilot.
          </p>
        </div>

        <div className="landing-features__grid">
          {features.map((f, i) => (
            <div
              key={i}
              className="feature-card animate-slide-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="feature-card__icon" style={{ background: f.bg, color: f.color }}>
                {f.icon}
              </div>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
              <div className="feature-card__arrow" style={{ color: f.color }}>→</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="landing-how">
        <div className="landing-section-header animate-slide-up">
          <span className="landing-section-tag">Process</span>
          <h2 className="landing-section-title">Get Hired in 3 Simple Steps</h2>
          <p className="landing-section-sub">HireFlow AI handles the complexity so you can focus on what matters.</p>
        </div>

        <div className="landing-how__steps">
          {steps.map((s, i) => (
            <div key={i} className="how-step animate-slide-up" style={{ animationDelay: `${i * 150}ms` }}>
              <div className="how-step__number">{s.step}</div>
              {i < steps.length - 1 && <div className="how-step__connector" />}
              <h3 className="how-step__title">{s.title}</h3>
              <p className="how-step__desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="landing-cta">
        <div className="landing-cta__glow" />
        <div className="landing-cta__content animate-slide-up">
          <h2 className="landing-cta__title">Ready to Supercharge Your Job Search?</h2>
          <p className="landing-cta__sub">
            Join 50,000+ job seekers who found their dream jobs 3x faster with HireFlow AI.
          </p>
          <div className="landing-cta__btns">
            <button
              id="cta-signup-btn"
              className="landing-btn landing-btn--white"
              onClick={() => navigate('/register')}
            >
              Create Free Account
            </button>
            <button
              id="cta-signin-btn"
              className="landing-btn landing-btn--outline-white"
              onClick={() => navigate('/login')}
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="landing-footer">
        <div className="landing-footer__inner">
          <div className="landing-footer__brand">
            <span className="landing-nav__logo-icon">⚡</span>
            <span className="landing-footer__brand-name">HireFlow AI</span>
          </div>
          <p className="landing-footer__copy">© 2026 HireFlow AI. Built for the future of hiring.</p>
          <div className="landing-footer__links">
            <button onClick={() => navigate('/login')} className="landing-footer__link">Sign In</button>
            <button onClick={() => navigate('/register')} className="landing-footer__link">Sign Up</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
