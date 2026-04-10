import React, { useState, useEffect, useRef } from 'react';
import { Search, X, MapPin, Briefcase, TrendingUp } from 'lucide-react';
import { useJobContext } from '../../context/JobContext';
import './SearchBar.css';

const SearchBar = ({ placeholder }) => {
  const { searchQuery, setSearchQuery, allJobs } = useJobContext();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = allJobs
    .filter(job => 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      job.company.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .slice(0, 5);

  const handleSuggestionClick = (text) => {
    setSearchQuery(text);
    setShowSuggestions(false);
  };

  return (
    <div className="search-bar" ref={containerRef}>
      <div className="search-bar__wrapper">
        <div className="search-bar__icon">
          <Search size={24} strokeWidth={2.5} />
        </div>
        
        <input
          type="text"
          className="search-bar__input"
          placeholder={placeholder || "Search by company name, title, or keywords..."}
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
        />

        {searchQuery && (
          <button className="search-bar__clear" onClick={() => setSearchQuery('')}>
            <X size={18} strokeWidth={3} />
          </button>
        )}
      </div>

      {showSuggestions && searchQuery && suggestions.length > 0 && (
        <div className="search-bar__suggestions">
          <div className="p-4 bg-gray-50 border-b border-border-color">
             <span className="text-[10px] font-black text-text-secondary uppercase tracking-widest flex items-center gap-2">
                <TrendingUp size={12} /> Recommended for you
             </span>
          </div>
          {suggestions.map((job) => (
            <div 
              key={job.id} 
              className="search-bar__suggestion-item"
              onClick={() => handleSuggestionClick(job.title)}
            >
              <div className="search-bar__suggestion-icon">
                <Briefcase size={16} />
              </div>
              <div className="flex flex-col">
                <span className="search-bar__suggestion-text">{job.title}</span>
                <span className="text-xs text-text-secondary font-medium">{job.company}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
