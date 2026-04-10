import React from 'react';
import { useJobContext } from '../../context/JobContext';
import JobCard from '../../components/JobCard/JobCard';
import { Bookmark, Search, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const SavedJobs = () => {
  const { savedJobs } = useJobContext();

  return (
    <div className="pt-32 pb-12 container mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 animate-fade-in">
        <div>
          <h1 className="text-4xl font-black text-text-primary mb-2">Saved <span className="text-danger underline">Opportunities</span></h1>
          <p className="text-text-secondary font-medium">Your curated collection of jobs you're interested in.</p>
        </div>
      </div>

      {savedJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {savedJobs.map((job, i) => (
            <JobCard key={job.id} job={job} delay={`delay-${(i % 5) * 100}`} />
          ))}
        </div>
      ) : (
        <div className="p-20 text-center bg-gray-50 border-2 border-dashed border-border-color rounded-3xl animate-fade-in">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-danger shadow-sm">
             <Bookmark size={32} />
          </div>
          <h2 className="text-2xl font-black text-text-primary mb-2">No saved jobs yet</h2>
          <p className="text-text-secondary font-medium mb-8">Found something interesting? Click the heart icon to save it for later.</p>
          <Link to="/jobs" className="btn--primary px-10">Browse Job Board</Link>
        </div>
      )}
    </div>
  );
};

export default SavedJobs;
