import React from 'react';
import { useJobContext } from '../../context/JobContext';
import JobCard from '../../components/JobCard/JobCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import { Filter, Briefcase, MapPin, DollarSign, Search } from 'lucide-react';
import './Jobs.css';

const Jobs = () => {
  const { jobs, filters, setFilters } = useJobContext();

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="jobs-page container mx-auto px-6">
      <header className="jobs-hero animate-fade-in">
        <h1 className="jobs-hero__title">Discover Your Next <br /> <span className="text-primary underline decoration-secondary">Dream Career</span></h1>
        <p className="jobs-hero__subtitle">Browse thousands of real job opportunities from top companies around the world.</p>
        
        <div className="w-full max-w-3xl mt-8">
            <SearchBar placeholder="Try searching 'Frontend Developer' or 'Google'..." />
        </div>
      </header>

      <div className="jobs-filters animate-slide-up delay-200">
        <div className="jobs-filters__header">
          <h3 className="jobs-filters__title">
            <Filter size={18} className="text-primary" />
            Filter Opportunities
          </h3>
          <button 
            className="text-xs font-bold text-text-secondary hover:text-danger uppercase tracking-widest"
            onClick={() => setFilters({ type: 'All', category: 'All', salary: 0 })}
          >
            Clear All
          </button>
        </div>

        <div className="jobs-filters__grid">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest flex items-center gap-2">
                <Briefcase size={12} /> Job Type
            </label>
            <select 
              className="input py-2" 
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest flex items-center gap-2">
                <MapPin size={12} /> Location
            </label>
            <select 
              className="input py-2"
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="All">Anywhere</option>
              <option value="Local">Local Only</option>
              <option value="Remote">Remote Only</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest flex items-center gap-2">
                <DollarSign size={12} /> Min Salary ($)
            </label>
            <input 
              type="range" 
              min="0" 
              max="200000" 
              step="10000"
              className="w-full accent-primary"
              value={filters.salary}
              onChange={(e) => handleFilterChange('salary', parseInt(e.target.value))}
            />
            <div className="flex justify-between text-[10px] font-bold text-text-secondary">
                <span>$0</span>
                <span className="text-primary">${filters.salary / 1000}k+</span>
                <span>$200k</span>
            </div>
          </div>
        </div>
      </div>

      {jobs.length > 0 ? (
        <div className="jobs-grid">
          {jobs.map((job, index) => (
            <JobCard 
              key={job.id} 
              job={job} 
              delay={`delay-${(index % 5) * 100}`}
            />
          ))}
        </div>
      ) : (
        <div className="jobs-empty animate-fade-in">
          <div className="w-16 h-16 bg-bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-text-secondary">
             <Search size={32} />
          </div>
          <h2 className="text-xl font-bold mb-2">No matching jobs found</h2>
          <p className="text-text-secondary font-medium mb-6">Try adjusting your filters or search keywords to find what you're looking for.</p>
          <button className="btn--primary" onClick={() => setFilters({ type: 'All', category: 'All', salary: 0 })}>Reset Filters</button>
        </div>
      )}
    </div>
  );
};

export default Jobs;
