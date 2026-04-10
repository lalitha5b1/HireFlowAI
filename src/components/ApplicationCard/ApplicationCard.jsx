import React from 'react';
import { 
  Building2, 
  Calendar, 
  Trash2, 
  ExternalLink, 
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle
} from 'lucide-react';
import { useJobContext } from '../../context/JobContext';
import { useApplicationContext } from '../../context/ApplicationContext';
import { APPLICATION_STATUS } from '../../utils/constants';
import './ApplicationCard.css';

const ApplicationCard = ({ application, delay }) => {
  const { allJobs } = useJobContext();
  const { deleteApplication } = useApplicationContext();
  const job = allJobs.find(j => j.id === application.jobId);

  if (!job) return null;

  const getStatusClass = (status) => {
    switch (status) {
      case APPLICATION_STATUS.APPLIED: return 'application-card__status--applied';
      case APPLICATION_STATUS.INTERVIEWING: return 'application-card__status--interviewing';
      case APPLICATION_STATUS.OFFERED: return 'application-card__status--offered';
      case APPLICATION_STATUS.REJECTED: return 'application-card__status--rejected';
      default: return '';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case APPLICATION_STATUS.APPLIED: return <CheckCircle2 size={14} />;
      case APPLICATION_STATUS.INTERVIEWING: return <Clock size={14} />;
      case APPLICATION_STATUS.OFFERED: return <TrendingUpIcon size={14} />;
      case APPLICATION_STATUS.REJECTED: return <XCircle size={14} />;
      default: return <AlertCircle size={14} />;
    }
  };

  return (
    <div className={`application-card animate-slide-up ${delay}`}>
      <div className="application-card__header">
        <div className="application-card__company-info">
          <img src={job.logo} alt={job.company} className="application-card__logo" />
          <div>
            <h4 className="application-card__title">{job.title}</h4>
            <span className="application-card__company-name">{job.company}</span>
          </div>
        </div>
        <div className={`application-card__status ${getStatusClass(application.status)}`}>
          {getStatusIcon(application.status)}
          <span className="ml-2">{application.status}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs font-bold text-text-secondary uppercase tracking-widest">
         <div className="flex items-center gap-2">
            <Calendar size={12} /> Applied on {new Date(application.appliedDate).toLocaleDateString()}
         </div>
         <div className="flex items-center gap-2">
            <Building2 size={12} /> {job.location}
         </div>
      </div>

      <div className="application-card__footer">
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-text-secondary uppercase tracking-widest font-black">Latest Event:</span>
          <span className="text-[10px] font-bold text-primary">{application.timeline[application.timeline.length - 1].note}</span>
        </div>
        <div className="application-card__actions">
          <button className="application-card__action-btn" title="View Details">
            <ExternalLink size={18} />
          </button>
          <button 
            className="application-card__action-btn hover:text-danger" 
            title="Remove"
            onClick={() => deleteApplication(application.id)}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const TrendingUpIcon = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
    </svg>
);

export default ApplicationCard;
