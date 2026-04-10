import React, { useState } from 'react';
import { useApplicationContext } from '../../context/ApplicationContext';
import { useJobContext } from '../../context/JobContext';
import ApplicationCard from '../../components/ApplicationCard/ApplicationCard';
import { History, Search, Filter, HistoryIcon, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Applications = () => {
  const { applications } = useApplicationContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filtered = applications.filter(app => {
    // This requires more job data lookup usually
    return filterStatus === 'All' || app.status === filterStatus;
  });

  return (
    <div className="pt-32 pb-12 container mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 animate-fade-in">
        <div>
          <h1 className="text-4xl font-black text-text-primary mb-2">My Career <span className="text-primary underline">Journey</span></h1>
          <p className="text-text-secondary font-medium">Track your application progress and manage upcoming interviews.</p>
        </div>
        
        <div className="flex gap-4">
            <div className="relative group">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
                <input 
                    type="text" 
                    className="input pl-12 pr-4 py-2 min-w-[250px]" 
                    placeholder="Search apps..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <select 
                className="input py-2 px-4"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
            >
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offered">Offered</option>
            </select>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filtered.map((app, i) => (
            <ApplicationCard key={app.id} application={app} delay={`delay-${(i % 5) * 100}`} />
          ))}
        </div>
      ) : (
        <div className="p-20 text-center bg-gray-50 border-2 border-dashed border-border-color rounded-3xl animate-fade-in">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-text-secondary shadow-sm">
             <History size={32} />
          </div>
          <h2 className="text-2xl font-black text-text-primary mb-2">No applications yet</h2>
          <p className="text-text-secondary font-medium mb-8">Ready to take the next step? Explore open roles and start applying.</p>
          <Link to="/jobs" className="btn--primary px-10">Explore Opportunities</Link>
        </div>
      )}
    </div>
  );
};

export default Applications;
