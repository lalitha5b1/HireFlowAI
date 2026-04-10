import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORAGE_KEYS, APPLICATION_STATUS } from '../utils/constants';

const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
    if (saved) setApplications(JSON.parse(saved));
  }, []);

  const submitApplication = (jobId, quizResponses, resumeUsed) => {
    const newApplication = {
      id: `app_${Date.now()}`,
      jobId,
      quizResponses,
      resumeUsed,
      status: APPLICATION_STATUS.APPLIED,
      appliedDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
      timeline: [
        { status: APPLICATION_STATUS.APPLIED, date: new Date().toISOString().split('T')[0], note: "Application submitted successfully." }
      ]
    };

    const updated = [newApplication, ...applications];
    setApplications(updated);
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
    return newApplication;
  };

  const updateApplicationStatus = (appId, newStatus, note = "") => {
    const updated = applications.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          status: newStatus,
          lastUpdated: new Date().toISOString().split('T')[0],
          timeline: [...app.timeline, { status: newStatus, date: new Date().toISOString().split('T')[0], note }]
        };
      }
      return app;
    });
    setApplications(updated);
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
  };

  const deleteApplication = (appId) => {
    const updated = applications.filter(app => app.id !== appId);
    setApplications(updated);
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
  };

  return (
    <ApplicationContext.Provider value={{ applications, submitApplication, updateApplicationStatus, deleteApplication }}>
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplicationContext = () => useContext(ApplicationContext);
