import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { STORAGE_KEYS } from '../utils/constants';
import { JOBS } from '../utils/mockData';

const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(JOBS);
  const [savedJobIds, setSavedJobIds] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: 'All',
    category: 'All',
    salary: 0
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SAVED_JOBS);
    if (saved) setSavedJobIds(JSON.parse(saved));
  }, []);

  const toggleSaveJob = (jobId) => {
    setSavedJobIds(prev => {
      const isSaved = prev.includes(jobId);
      const next = isSaved ? prev.filter(id => id !== jobId) : [...prev, jobId];
      localStorage.setItem(STORAGE_KEYS.SAVED_JOBS, JSON.stringify(next));
      return next;
    });
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch = job.company.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            job.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filters.type === 'All' || job.type === filters.type;
      const matchesCategory = filters.category === 'All' || job.jobCategory === filters.category;
      const matchesSalary = job.salary.min >= filters.salary;
      
      return matchesSearch && matchesType && matchesCategory && matchesSalary;
    });
  }, [jobs, searchQuery, filters]);

  const savedJobs = useMemo(() => {
    return jobs.filter(job => savedJobIds.includes(job.id));
  }, [jobs, savedJobIds]);

  return (
    <JobContext.Provider value={{ 
      jobs: filteredJobs, 
      allJobs: jobs,
      savedJobs, 
      savedJobIds,
      toggleSaveJob, 
      searchQuery, 
      setSearchQuery,
      filters,
      setFilters
    }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobContext = () => useContext(JobContext);
