import React, { useState } from 'react';
import { X, ArrowRight, ArrowLeft, CheckCircle2, LogIn, UserPlus, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApplicationContext } from '../../context/ApplicationContext';
import { useToast } from '../../context/ToastContext';
import { QUIZ_QUESTIONS } from '../../utils/mockData';
import './QuizModal.css';

const QuizModal = ({ isOpen, onClose, jobId, jobTitle }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState({});
  const [phase, setPhase] = useState('quiz'); // 'quiz' | 'auth' | 'done'
  const [salaryValue, setSalaryValue] = useState(80000);

  const { user, loginWithGoogle } = useAuth();
  const { submitApplication } = useApplicationContext();
  const { addToast } = useToast();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const currentQuestion = QUIZ_QUESTIONS[currentStep];
  const progress = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

  const handleOptionSelect = (value) => {
    setResponses(prev => ({ ...prev, [currentQuestion.id]: value }));
  };

  const isCurrentAnswered = () => {
    if (currentQuestion.type === 'range') return true;
    return !!responses[currentQuestion.id];
  };

  const nextStep = () => {
    if (currentQuestion.type === 'range') {
      setResponses(prev => ({ ...prev, [currentQuestion.id]: `$${(salaryValue / 1000).toFixed(0)}k/year` }));
    }
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      if (user) {
        submitApplication(jobId, responses, 'Quiz Submission');
        addToast(`Successfully applied to ${jobTitle}!`, 'success');
        setPhase('done');
        setTimeout(() => { onClose(); navigate('/applications'); }, 1800);
      } else {
        setPhase('auth');
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  const handleGoogleSignIn = () => {
    loginWithGoogle();
    submitApplication(jobId, responses, 'Quiz Submission');
    addToast(`Successfully applied to ${jobTitle}!`, 'success');
    setPhase('done');
    setTimeout(() => { onClose(); navigate('/applications'); }, 1800);
  };

  const handleLoginRedirect = () => {
    onClose();
    navigate('/login', { state: { pendingApplication: { jobId, responses } } });
  };

  const handleRegisterRedirect = () => {
    onClose();
    navigate('/register', { state: { pendingApplication: { jobId, responses } } });
  };

  return (
    <div className="quiz-modal">
      <div className="quiz-modal__backdrop" onClick={onClose} />
      <div className="quiz-modal__content">

        {/* QUIZ PHASE */}
        {phase === 'quiz' && (
          <>
            <div className="quiz-modal__header">
              <div className="quiz-modal__header-top">
                <div>
                  <p className="quiz-modal__label">Pre-Application Quiz</p>
                  <p className="quiz-modal__job-title">Applying for: <span>{jobTitle}</span></p>
                </div>
                <button onClick={onClose} className="quiz-modal__close-btn" aria-label="Close">
                  <X size={22} />
                </button>
              </div>
              <div className="quiz-modal__progress">
                <div className="quiz-modal__progress-bar" style={{ width: `${progress}%` }} />
              </div>
              <p className="quiz-modal__progress-label">Question {currentStep + 1} of {QUIZ_QUESTIONS.length}</p>
            </div>

            <div className="quiz-modal__body">
              <h2 className="quiz-modal__question">{currentQuestion.question}</h2>
              <div className="quiz-modal__options">
                {(currentQuestion.type === 'dropdown' || currentQuestion.type === 'toggle') &&
                  currentQuestion.options.map(option => (
                    <button
                      key={option}
                      className={`quiz-modal__option ${responses[currentQuestion.id] === option ? 'quiz-modal__option--selected' : ''}`}
                      onClick={() => handleOptionSelect(option)}
                    >
                      {option}
                    </button>
                  ))
                }
                {currentQuestion.type === 'textarea' && (
                  <textarea
                    className="quiz-modal__textarea"
                    placeholder="Share your thoughts..."
                    value={responses[currentQuestion.id] || ''}
                    onChange={(e) => handleOptionSelect(e.target.value)}
                    rows={4}
                  />
                )}
                {currentQuestion.type === 'date' && (
                  <input
                    type="date"
                    className="quiz-modal__input"
                    value={responses[currentQuestion.id] || ''}
                    onChange={(e) => handleOptionSelect(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                )}
                {currentQuestion.type === 'range' && (
                  <div className="quiz-modal__range-wrapper">
                    <div className="quiz-modal__range-value">${(salaryValue / 1000).toFixed(0)}k / year</div>
                    <input
                      type="range"
                      min={currentQuestion.min}
                      max={currentQuestion.max}
                      step={5000}
                      value={salaryValue}
                      onChange={(e) => setSalaryValue(parseInt(e.target.value))}
                      className="quiz-modal__range"
                    />
                    <div className="quiz-modal__range-labels">
                      <span>${currentQuestion.min / 1000}k</span>
                      <span>${currentQuestion.max / 1000}k</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="quiz-modal__footer">
              <button className="quiz-modal__btn quiz-modal__btn--back" onClick={prevStep} disabled={currentStep === 0}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="quiz-modal__btn quiz-modal__btn--next" onClick={nextStep} disabled={!isCurrentAnswered()}>
                {currentStep === QUIZ_QUESTIONS.length - 1 ? 'Finish Quiz' : 'Next'} <ArrowRight size={16} />
              </button>
            </div>
          </>
        )}

        {/* AUTH PHASE */}
        {phase === 'auth' && (
          <div className="quiz-modal__auth">
            <div className="quiz-modal__auth-icon"><CheckCircle2 size={40} /></div>
            <h2 className="quiz-modal__auth-title">Quiz Complete!</h2>
            <p className="quiz-modal__auth-subtitle">
              Sign in or create an account to submit your application for <strong>{jobTitle}</strong>.
            </p>
            <div className="quiz-modal__auth-actions">
              <button className="quiz-modal__auth-btn quiz-modal__auth-btn--google" onClick={handleGoogleSignIn}>
                <Globe size={20} /> Continue with Google
              </button>
              <button className="quiz-modal__auth-btn quiz-modal__auth-btn--login" onClick={handleLoginRedirect}>
                <LogIn size={20} /> Sign In to Account
              </button>
              <button className="quiz-modal__auth-btn quiz-modal__auth-btn--register" onClick={handleRegisterRedirect}>
                <UserPlus size={20} /> Create Free Account
              </button>
            </div>
          </div>
        )}

        {/* DONE PHASE */}
        {phase === 'done' && (
          <div className="quiz-modal__done">
            <div className="quiz-modal__done-icon"><CheckCircle2 size={48} /></div>
            <h2 className="quiz-modal__done-title">Application Submitted!</h2>
            <p className="quiz-modal__done-subtitle">Redirecting to your applications dashboard...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizModal;
