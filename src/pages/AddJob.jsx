import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import { Building2, Briefcase, Calendar, CheckCircle2, ArrowLeft } from 'lucide-react';

const AddJob = () => {
  const { addJob } = useJobs();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    date: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addJob(formData);
    navigate('/jobs');
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-2xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-primary font-bold mb-8 transition-colors group"
      >
        <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
        Back
      </button>

      <div className="animate-slide-up">
        <div className="flex items-center gap-4 mb-10">
            <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                <PlusIcon size={30} />
            </div>
            <div>
                <h1 className="text-3xl font-black text-gray-900">Add Application</h1>
                <p className="text-gray-500 font-medium">Keep your job search organized</p>
            </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-border/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Company Name</label>
              <div className="relative group">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="text"
                  required
                  placeholder="e.g. Google, Apple, etc."
                  className="input-field pl-12"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Position / Role</label>
              <div className="relative group">
                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="text"
                  required
                  placeholder="e.g. Frontend Developer"
                  className="input-field pl-12"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Application Date</label>
                <div className="relative group">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                  <input
                    type="date"
                    required
                    className="input-field pl-12"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Current Status</label>
                <select
                  className="input-field px-4"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Accepted">Accepted</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full btn-primary py-4 rounded-2xl flex items-center justify-center gap-2 group mt-4"
            >
              <CheckCircle2 size={20} />
              <span className="font-bold">Save Application</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// Simple internal helper for the icon
const PlusIcon = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M5 12h14" />
    </svg>
);

export default AddJob;
