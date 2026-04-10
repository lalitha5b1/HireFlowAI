import React from 'react';
import { RefreshCw } from 'lucide-react';
import './LoadingSpinner.css';

const LoadingSpinner = () => {
  return (
    <div className="loading-spinner">
      <div className="loading-spinner__icon">
        <RefreshCw size={48} className="animate-spin text-primary" />
      </div>
      <p className="loading-spinner__text uppercase tracking-widest font-black text-xs text-text-secondary mt-4">
        Connecting to Career Network...
      </p>
    </div>
  );
};

export default LoadingSpinner;
