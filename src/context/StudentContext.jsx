import React, { createContext, useContext, useState, useEffect } from 'react';

const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('students');
    if (saved) setStudents(JSON.parse(saved));
  }, []);

  const addStudent = (studentData) => {
    const newStudent = {
      id: `student_${Date.now()}`,
      ...studentData,
      submittedAt: new Date().toISOString(),
    };

    const updated = [newStudent, ...students];
    setStudents(updated);
    localStorage.setItem('students', JSON.stringify(updated));
    return newStudent;
  };

  const getStudentCount = () => students.length;

  return (
    <StudentContext.Provider value={{ students, addStudent, getStudentCount }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudents = () => useContext(StudentContext);