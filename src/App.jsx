import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { JobProvider } from './context/JobContext';
import { ApplicationProvider } from './context/ApplicationContext';
import { ToastProvider } from './context/ToastContext';
import { StudentProvider } from './context/StudentContext';

// Components
import Layout from './components/Layout/Layout';
import Toast from './components/Toast/Toast';
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner';

// Pages
import Landing from './pages/Landing/Landing';
import Dashboard from './pages/Dashboard/Dashboard';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Jobs from './pages/Jobs/Jobs';
import JobDetail from './pages/JobDetail/JobDetail';
import Applications from './pages/Applications/Applications';
import SavedJobs from './pages/SavedJobs/SavedJobs';
import ResumeAnalyzer from './pages/ResumeAnalyzer/ResumeAnalyzer';
import NotFound from './pages/NotFound/NotFound';
import StudentAdmin from './pages/StudentAdmin';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="h-screen flex items-center justify-center"><LoadingSpinner /></div>;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  return children;
};

// Redirects logged-in users away from auth pages (login/register)
const AuthRedirect = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
};

// A wrapper component that conditionally renders the Layout
const PageWrapper = ({ children, useLayout = true }) => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner />
      </div>
    );
  }

  if (!useLayout) return <>{children}</>;

  return <Layout>{children}</Layout>;
};

const AppRoutes = () => {
  return (
    <>
      <Toast />
      <Routes>
        {/* Full Screen Pages (No Sidebar/Navbar Layout) */}
        <Route path="/" element={<PageWrapper useLayout={false}><Landing /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper useLayout={false}><AuthRedirect><Login /></AuthRedirect></PageWrapper>} />
        <Route path="/register" element={<PageWrapper useLayout={false}><AuthRedirect><Register /></AuthRedirect></PageWrapper>} />

        {/* Dashboard Pages (With Sidebar/Navbar Layout) */}
        <Route path="/jobs" element={<PageWrapper><Jobs /></PageWrapper>} />
        <Route path="/jobs/:id" element={<PageWrapper><JobDetail /></PageWrapper>} />
        <Route path="/dashboard" element={<ProtectedRoute><PageWrapper><Dashboard /></PageWrapper></ProtectedRoute>} />
        <Route path="/applications" element={<ProtectedRoute><PageWrapper><Applications /></PageWrapper></ProtectedRoute>} />
        <Route path="/saved" element={<ProtectedRoute><PageWrapper><SavedJobs /></PageWrapper></ProtectedRoute>} />
        <Route path="/analyzer" element={<ProtectedRoute><PageWrapper><ResumeAnalyzer /></PageWrapper></ProtectedRoute>} />
        <Route path="/student-admin" element={<ProtectedRoute><PageWrapper><StudentAdmin /></PageWrapper></ProtectedRoute>} />

        {/* 404 */}
        <Route path="*" element={<PageWrapper useLayout={false}><NotFound /></PageWrapper>} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <JobProvider>
            <ApplicationProvider>
              <StudentProvider>
                <AppRoutes />
              </StudentProvider>
            </ApplicationProvider>
          </JobProvider>
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
