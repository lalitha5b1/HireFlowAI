import React, { useMemo } from 'react';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import { Briefcase, Clock, XCircle, CheckCircle, TrendingUp, Plus } from 'lucide-react';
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const { jobs } = useJobs();
  const { user } = useAuth();

  const stats = useMemo(() => {
    const total = jobs.length;
    const interview = jobs.filter(j => j.status === 'Interview').length;
    const rejected = jobs.filter(j => j.status === 'Rejected').length;
    const accepted = jobs.filter(j => j.status === 'Accepted').length;
    return { total, interview, rejected, accepted };
  }, [jobs]);

  const chartData = {
    labels: ['Applied', 'Interview', 'Rejected', 'Accepted'],
    datasets: [
      {
        label: 'Applications',
        data: [
          jobs.filter(j => j.status === 'Applied').length,
          stats.interview,
          stats.rejected,
          stats.accepted,
        ],
        backgroundColor: [
          'rgba(37, 99, 235, 0.6)',
          'rgba(245, 158, 11, 0.6)',
          'rgba(239, 68, 68, 0.6)',
          'rgba(16, 185, 129, 0.6)',
        ],
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Application Distribution',
        font: { size: 16, weight: 'bold' }
      },
    },
    scales: {
        y: {
            beginAtZero: true,
            ticks: {
                stepSize: 1
            }
        }
    }
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
      <header className="mb-10 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-black text-gray-900 mb-1">Welcome back, {user?.name}! 👋</h1>
                <p className="text-gray-500 font-medium">Here's what's happening with your job applications.</p>
            </div>
            <Link to="/add-job" className="btn-primary flex items-center justify-center gap-2 py-3 px-6 shadow-xl shadow-blue-100">
                <Plus size={20} />
                <span className="font-bold">Add New Job</span>
            </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard 
          title="Total Applications" 
          value={stats.total} 
          icon={Briefcase} 
          color="blue" 
          delay="stagger-1"
        />
        <StatCard 
          title="Interviews" 
          value={stats.interview} 
          icon={Clock} 
          color="orange" 
          delay="stagger-2"
        />
        <StatCard 
          title="Rejections" 
          value={stats.rejected} 
          icon={XCircle} 
          color="red" 
          delay="stagger-3"
        />
        <StatCard 
          title="Offers Received" 
          value={stats.accepted} 
          icon={CheckCircle} 
          color="green" 
          delay="stagger-4"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card p-8 h-[400px]">
          <Bar data={chartData} options={chartOptions} />
        </div>

        <div className="card p-8 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                <TrendingUp size={20} />
            </div>
            <h3 className="text-xl font-bold">Quick Insights</h3>
          </div>
          
          <div className="space-y-6 flex-1">
            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Conversion Rate</p>
                <p className="text-2xl font-black text-blue-900">
                    {stats.total > 0 ? ((stats.interview / stats.total) * 100).toFixed(1) : 0}%
                </p>
                <p className="text-xs text-blue-700 font-medium mt-1">Application to Interview ratio</p>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 font-medium">Most applied role</span>
                    <span className="font-bold text-gray-900">Software Engineer</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 font-medium">Response Rate</span>
                    <span className="font-bold text-gray-900">Low</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 font-medium">Top Company</span>
                    <span className="font-bold text-gray-900">{jobs[0]?.company || 'None'}</span>
                </div>
            </div>
          </div>

          <Link to="/jobs" className="mt-6 text-primary font-bold text-sm hover:underline flex items-center gap-1 group">
            View all applications
            <Plus size={14} className="transition-transform group-hover:rotate-90" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
