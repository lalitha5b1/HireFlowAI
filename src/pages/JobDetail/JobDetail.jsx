import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useJobContext } from '../../context/JobContext';
import { useApplicationContext } from '../../context/ApplicationContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import QuizModal from '../../components/QuizModal/QuizModal';
import { 
  Building2, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Send, 
  ChevronLeft,
  Briefcase,
  DollarSign,
  Calendar,
  Heart
} from 'lucide-react';
import './JobDetail.css';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { allJobs, savedJobIds, toggleSaveJob } = useJobContext();
  const { submitApplication } = useApplicationContext();
  const { user } = useAuth();
  const { addToast } = useToast();
  
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  
  const job = allJobs.find(j => j.id === id);
  const isSaved = savedJobIds.includes(job?.id);

  if (!job) return <div className="pt-32 text-center">Job not found</div>;

  const handleApply = () => {
    if (!user) {
      addToast('Please login to apply for this job', 'warning');
      navigate('/login', { state: { from: { pathname: `/jobs/${id}` } } });
      return;
    }
    setIsQuizOpen(true);
  };

  const onQuizComplete = (responses) => {
    setIsQuizOpen(false);
    submitApplication(job.id, responses, "Pasted Content");
    addToast(`Successfully applied to ${job.company}!`, 'success');
    navigate('/applications');
  };

  return (
    <div className="job-detail container mx-auto px-6">
      <button 
        onClick={() => navigate('/jobs')}
        className="flex items-center gap-2 text-text-secondary hover:text-primary font-bold mb-8 transition-colors group"
      >
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Job Listings
      </button>

      <header className="job-detail-header animate-fade-in">
        <img src={job.logo} alt={job.company} className="job-detail-logo" />
        <div className="flex-1">
          <h1 className="job-detail-title">{job.title}</h1>
          <div className="job-detail-subtitle">
            <span className="flex items-center gap-2 text-primary font-extrabold">{job.company} <ShieldCheck size={16} /></span>
            <span className="flex items-center gap-2 font-bold uppercase tracking-wider text-[12px]"><MapPin size={16} /> {job.location}</span>
            <span className="flex items-center gap-2 font-bold uppercase tracking-wider text-[12px]"><Clock size={16} /> {job.type}</span>
          </div>
        </div>
        <button 
          className={`p-4 rounded-2xl border-2 transition-all ${isSaved ? 'bg-danger/10 border-danger text-danger' : 'border-border-color text-text-secondary hover:border-danger hover:text-danger'}`}
          onClick={() => toggleSaveJob(job.id)}
        >
          <Heart size={24} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </header>

      <div className="job-detail-grid">
        <div className="animate-slide-up delay-200">
          <section className="job-detail-section">
            <h3 className="job-detail-section__title"><Briefcase size={20} className="text-primary" /> About the Position</h3>
            <p className="text-text-secondary font-medium leading-loose">{job.description}</p>
          </section>

          <section className="job-detail-section">
            <h3 className="job-detail-section__title text-secondary"><ShieldCheck size={20} /> Requirements</h3>
            <div className="job-detail-req-list">
              {job.requirements.map((req, i) => (
                <div key={i} className="job-detail-req-item">
                  <div className="w-5 h-5 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mt-0.5">
                    <CheckCircleIcon size={12} />
                  </div>
                  <span className="text-text-primary text-sm font-bold">{req}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="job-detail-section">
             <h3 className="job-detail-section__title"><Send size={20} className="text-accent" /> Why apply through HireFlow AI?</h3>
             <p className="text-sm text-text-secondary font-medium italic">
                Our platform uses advanced matching logic to ensure your profile reaches the right recruiters. By applying here, your application gets priority status and automated follow-ups.
             </p>
          </section>
        </div>

        <div className="job-detail-sidebar animate-slide-up delay-400">
          <div className="job-detail-apply-card p-8">
            <h4 className="text-lg font-black mb-4 flex items-center gap-2 text-white">Application Center</h4>
            <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between font-bold text-sm">
                    <span className="opacity-80">Starting at</span>
                    <span>${job.salary.min / 1000}k / year</span>
                </div>
                <div className="flex items-center justify-between font-bold text-sm">
                    <span className="opacity-80">Total Applicants</span>
                    <span>{job.applicants} Applied</span>
                </div>
                <div className="flex items-center justify-between font-bold text-sm">
                    <span className="opacity-80">Response Rate</span>
                    <span className="text-secondary font-black bg-white px-2 py-1 rounded-md">High</span>
                </div>
            </div>
            <button 
              className="w-full bg-white text-primary btn flex items-center justify-center gap-2 py-4 mb-4 hover:-translate-y-1 transition-transform"
              onClick={handleApply}
            >
              <Send size={20} /> <span className="font-extrabold uppercase tracking-wide">Submit Application</span>
            </button>
            <p className="text-[10px] text-center opacity-70 font-semibold">By applying, you agree to our terms of service and career growth roadmap.</p>
          </div>

          <div className="card border-dashed border-2 p-6 flex flex-col gap-4">
             <h4 className="font-black text-sm uppercase tracking-widest text-text-secondary">Related Details</h4>
             <div className="flex items-center gap-3">
                <div className="p-3 bg-bg-secondary rounded-xl text-primary"><DollarSign size={20} /></div>
                <div><p className="text-xs text-text-secondary font-bold">Max Package</p><p className="font-black">${job.salary.max / 1000}k</p></div>
             </div>
             <div className="flex items-center gap-3">
                <div className="p-3 bg-bg-secondary rounded-xl text-secondary"><Calendar size={20} /></div>
                <div><p className="text-xs text-text-secondary font-bold">Posted Date</p><p className="font-black">{new Date(job.postedDate).toLocaleDateString()}</p></div>
             </div>
          </div>
        </div>
      </div>

      <QuizModal 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)} 
        onComplete={onQuizComplete}
        jobTitle={job.title}
      />
    </div>
  );
};

const CheckCircleIcon = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

export default JobDetail;
