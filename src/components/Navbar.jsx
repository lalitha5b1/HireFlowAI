import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Briefcase, FileSearch, LogOut, PlusCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Enhanced clsx with tailwind-merge
 */
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'My Jobs', path: '/jobs', icon: Briefcase },
    { name: 'Resume AI', path: '/analyzer', icon: FileSearch },
  ];

  if (!user) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border h-16 flex items-center px-4 md:px-8">
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110">
            <Briefcase size={22} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">
            HireFlow <span className="text-primary">AI</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 md:gap-4">
          <div className="hidden md:flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                  location.pathname === link.path 
                    ? "bg-white text-primary shadow-sm" 
                    : "text-gray-500 hover:text-primary hover:bg-white/50"
                )}
              >
                <link.icon size={18} />
                {link.name}
              </Link>
            ))}
          </div>

          <Link to="/add-job" className="md:hidden p-2 text-primary">
            <PlusCircle size={24} />
          </Link>

          <div className="h-8 w-[1px] bg-border mx-2 hidden md:block"></div>

          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-sm font-semibold">{user.name}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Premium</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-300"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
