import React from 'react';
import { Trash2, Edit2, Calendar, MapPin, ExternalLink } from 'lucide-react';

const JobCard = ({ job, onDelete, onEdit, delay }) => {
  const statusColors = {
    Applied: 'bg-blue-100 text-blue-700 border-blue-200',
    Interview: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    Rejected: 'bg-red-100 text-red-700 border-red-200',
    Accepted: 'bg-green-100 text-green-700 border-green-200',
  };

  return (
    <div 
      className={`card group animate-slide-up ${delay}`}
      style={{ animationFillMode: 'both' }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center border border-border group-hover:border-primary/30 transition-colors">
            <span className="text-xl font-bold text-primary">{job.company[0]}</span>
          </div>
          <div>
            <h4 className="font-bold text-lg leading-tight transition-colors group-hover:text-primary">{job.position}</h4>
            <p className="text-gray-500 text-sm font-medium">{job.company}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColors[job.status] || statusColors.Applied}`}>
          {job.status}
        </span>
      </div>

      <div className="space-y-2 mb-6 text-sm text-gray-500 font-medium">
        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-gray-400" />
          <span>Applied on {new Date(job.date).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2">
            <MapPin size={14} className="text-gray-400" />
            <span>Remote / Hybrid</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4 mt-auto">
        <div className="flex items-center gap-1">
            <button className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors">
                <ExternalLink size={18} />
            </button>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => onEdit(job)}
            className="p-2 text-gray-400 hover:text-secondary hover:bg-secondary/5 rounded-lg transition-colors"
          >
            <Edit2 size={18} />
          </button>
          <button 
            onClick={() => onDelete(job.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
