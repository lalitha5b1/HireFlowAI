import React, { useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApplicationContext } from '../../context/ApplicationContext';
import { useJobContext } from '../../context/JobContext';
import StatCard from '../../components/StatCard/StatCard';
import ApplicationCard from '../../components/ApplicationCard/ApplicationCard';
import HeroBanner from '../../components/HeroBanner/HeroBanner';
import ContentCard from '../../components/ContentCard/ContentCard';
import { 
  Briefcase, 
  Clock, 
  CheckCircle, 
  TrendingUp, 
  PieChart,
  ChevronRight,
  Plus
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Link } from 'react-router-dom';
import './Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const { user } = useAuth();
  const { applications } = useApplicationContext();
  const { savedJobs } = useJobContext();

  const metrics = useMemo(() => {
    return {
      total: applications.length,
      interviewing: applications.filter(a => a.status === 'Interviewing').length,
      offered: applications.filter(a => a.status === 'Offered').length,
      rejected: applications.filter(a => a.status === 'Rejected').length,
      rate: applications.length > 0 ? ((applications.filter(a => a.status === 'Offered').length / applications.length) * 100).toFixed(0) : 0
    };
  }, [applications]);

  const chartData = {
    labels: ['Completed', 'Pending', 'Rejected'],
    datasets: [{
      label: 'Volume',
      data: [metrics.offered, metrics.interviewing + 1, metrics.rejected],
      backgroundColor: ['#10b981', '#f97316', '#ef4444'],
      borderRadius: 10,
    }]
  };

  return (
    <div className="dashboard-content animate-fade-in">
      <HeroBanner 
        title={`Welcome back, ${user?.name?.split(' ')[0]}!`}
        description="Ready to take the next step in your career? Track applications, analyze your resume, and discover new opportunities."
      >
        <Link to="/jobs" className="btn--primary flex items-center gap-2">
            <Plus size={20} /> Find Jobs
        </Link>
        <Link to="/applications" className="btn--outline flex items-center gap-2">
            View Applications
        </Link>
      </HeroBanner>

      <div className="dashboard-stats mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Applied" value={metrics.total} icon={Briefcase} color="blue" trend={12} delay="delay-100" />
        <StatCard label="Interviewing" value={metrics.interviewing} icon={Clock} color="orange" trend={5} delay="delay-200" />
        <StatCard label="Offers Recieved" value={metrics.offered} icon={CheckCircle} color="green" delay="delay-300" />
        <StatCard label="Success Rate" value={`${metrics.rate}%`} icon={TrendingUp} color="blue" delay="delay-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <ContentCard 
            title={<><Clock size={20} className="text-primary"/> Recent Applications</>}
            action={<Link to="/applications" className="text-xs font-bold text-primary hover:underline flex items-center">View All <ChevronRight size={14} /></Link>}
            isEmpty={applications.length === 0}
            emptyMessage="You haven't applied to any jobs yet."
            className="animate-slide-up delay-300"
          >
            <div className="flex flex-col gap-4">
              {applications.slice(0, 3).map((app, i) => (
                  <ApplicationCard key={app.id} application={app} delay={`delay-${i * 100}`} hideActions />
              ))}
              {applications.length === 0 && (
                <Link to="/jobs" className="text-primary font-bold mt-2 inline-block text-center w-full">Start applying</Link>
              )}
            </div>
          </ContentCard>

          <ContentCard 
            title={<><PieChart size={20} className="text-secondary"/> Application Metrics</>}
            className="animate-slide-up delay-400 h-80"
          >
            <div className="h-full w-full relative">
                <Bar 
                    data={chartData} 
                    options={{ 
                        maintainAspectRatio: false, 
                        plugins: { legend: { display: false } },
                        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
                    }} 
                />
            </div>
          </ContentCard>
        </div>

        <div className="flex flex-col gap-8">
           <ContentCard 
              title={`Saved Opportunities (${savedJobs.length})`}
              isEmpty={savedJobs.length === 0}
              emptyMessage="No jobs saved yet."
              className="animate-slide-up delay-500"
           >
              <div className="flex flex-col gap-3">
                  {savedJobs.slice(0, 4).map(job => (
                      <div key={job.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-white border border-transparent hover:border-border-color transition-all">
                          <img src={job.logo} alt="" className="w-10 h-10 object-contain rounded" />
                          <div className="flex-1 overflow-hidden">
                              <p className="text-sm font-bold truncate">{job.title}</p>
                              <p className="text-[10px] text-text-secondary font-bold uppercase truncate">{job.company}</p>
                          </div>
                          <Link to={`/jobs/${job.id}`} className="text-primary bg-primary/10 p-1.5 rounded-lg hover:bg-primary hover:text-white transition-colors">
                            <Plus size={16} />
                          </Link>
                      </div>
                  ))}
              </div>
           </ContentCard>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
