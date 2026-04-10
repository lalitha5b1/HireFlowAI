import React, { useState } from 'react';
import { useJobs } from '../context/JobContext';
import JobCard from '../components/JobCard';
import ConfirmModal from '../components/ConfirmModal';
import Toast from '../components/Toast';
import { Search, Filter, Plus, Briefcase } from 'lucide-react';

const Jobs = () => {
  const { jobs, deleteJob, updateJob } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState(null);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.company.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || job.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = () => {
    deleteJob(deleteId);
    setToast({ message: 'Application deleted successfully', type: 'success' });
    setDeleteId(null);
  };

  const statuses = ['All', 'Applied', 'Interview', 'Rejected', 'Accepted'];

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 animate-fade-in">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">My Applications</h1>
          <p className="text-gray-500 font-medium flex items-center gap-2">
            <Briefcase size={18} />
            Tracking {jobs.length} total applications
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search companies or roles..."
              className="input-field pl-12 pr-4 py-3 min-w-[280px]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
            <select
              className="input-field pl-12 pr-10 appearance-none bg-white cursor-pointer"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job, index) => (
            <JobCard 
              key={job.id} 
              job={job} 
              onDelete={(id) => setDeleteId(id)}
              onEdit={(job) => { /* Edit logic would go here, maybe a modal */ }}
              delay={`stagger-${(index % 5) + 1}`}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 animate-fade-in">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-4">
            <Search size={40} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">No applications found</h3>
          <p className="text-gray-500 font-medium text-center px-4">
            Try adjusting your search or filters to see more results.
          </p>
        </div>
      )}

      <ConfirmModal 
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Application?"
        message="Are you sure you want to remove this job application? This action cannot be undone."
      />

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
};

export default Jobs;
