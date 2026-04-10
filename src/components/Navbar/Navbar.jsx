import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Briefcase, 
  Search, 
  Bell, 
  LogOut, 
  Menu, 
  X,
  Compass,
  Home,
  BookOpen
} from 'lucide-react';
import './Navbar.css';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Browse Jobs', path: '/jobs', icon: Compass },
    { name: 'Resources', path: '#', icon: BookOpen },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        {/* Left Side: Logo */}
        <div className="flex items-center gap-4">
          {user && (
            <button className="md:hidden p-2 text-text-primary" onClick={toggleSidebar}>
              <Menu size={24} />
            </button>
          )}
          <Link to="/" className="navbar__logo">
            <div className="navbar__logo-icon uppercase">
              <Briefcase size={22} strokeWidth={3} />
            </div>
            <span className="hidden sm:inline font-bold text-lg">HireFlow <span className="text-primary">AI</span></span>
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex navbar__nav">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`navbar__link ${isActive(link.path) ? 'navbar__link--active' : ''}`}
            >
              <span>{link.name}</span>
            </Link>
          ))}
        </div>

        {/* Right Side: Search & Profile */}
        <div className="navbar__actions">
          {user ? (
            <>
              {/* Search Bar */}
              <div className="hidden lg:flex relative mr-4">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
                <input 
                  type="text" 
                  placeholder="Search jobs, skills..." 
                  className="navbar__search" 
                />
              </div>

              <button className="p-2 text-text-secondary hover:text-primary transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full ring-2 ring-white"></span>
              </button>
              
              <div className="navbar__profile" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <img src={user.avatar} alt="Avatar" className="navbar__avatar" />
              </div>
              
              <button onClick={logout} className="p-2 text-text-secondary hover:text-danger transition-colors">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-text-primary font-bold hover:text-primary transition-colors text-sm">Log in</Link>
              <Link to="/register" className="btn--primary py-2 px-5 text-sm">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
