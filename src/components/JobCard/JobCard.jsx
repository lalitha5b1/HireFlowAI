import React from 'react';
import { 
  Building2, 
  MapPin, 
  Clock, 
  Heart, 
  ArrowRight,
  TrendingUp,
  Globe
} from 'lucide-react';
import { useJobContext } from '../../context/JobContext';
import './JobCard.css';

const JobCard = ({ job, delay }) => {
  const { toggleSaveJob, savedJobIds } = useJobContext();
  const isSaved = savedJobIds.includes(job.id);

  const formatSalary = (salary) => {
    const kMin = salary.min / 1000;
    const kMax = salary.max / 1000;
    return `${salary.currency === 'USD' ? '$' : ''}${kMin}k - ${kMax}k`;
  };

  return (
    <div className={`job-card animate-bounce-in ${delay}`}>
      <div className="job-card__header">
        <div className="job-card__company">
          <div className="job-card__logo-wrapper">
            <img src={job.logo} alt={job.company} className="job-card__logo" />
          </div>
          <div className="job-card__meta">
            <h3 className="job-card__title">{job.title}</h3>
            <span className="job-card__company-name">{job.company}</span>
          </div>
        </div>
        <button 
          className={`job-card__save-btn ${isSaved ? 'job-card__save-btn--active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleSaveJob(job.id);
          }}
        >
          <Heart size={20} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="job-card__info">
        <div className="job-card__info-item">
          <MapPin size={14} />
          <span>{job.location}</span>
        </div>
        <div className="job-card__info-item">
          {job.jobCategory === 'Remote' ? <Globe size={14} /> : <Building2 size={14} />}
          <span>{job.jobCategory}</span>
        </div>
        <div className="job-card__info-item">
          <Clock size={14} />
          <span>{job.type}</span>
        </div>
      </div>

      <div className="job-card__footer">
        <div className="job-card__salary">
          <span className="job-card__salary-label">Starting Salary</span>
          <span className="job-card__salary-value">{formatSalary(job.salary)}</span>
        </div>
        <div className={`badge ${job.type === 'Full-time' ? 'job-card__badge--full-time' : 'job-card__badge--part-time'}`}>
          {job.type}
        </div>
      </div>
      
      <div className="flex items-center justify-end mt-2">
         <div className="text-primary font-bold text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            Quick Apply <ArrowRight size={14} />
         </div>
      </div>
    </div>
  );
};

export default JobCard;
