import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Bookmark, 
  History, 
  FileSearch, 
  Users,
  Settings,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const sections = [
    {
      title: 'DASHBOARD',
      items: [
        { name: 'Overview', path: '/', icon: LayoutDashboard },
        { name: 'Applications', path: '/applications', icon: History },
        { name: 'Saved Jobs', path: '/saved', icon: Bookmark },
      ]
    },
    {
      title: 'TOOLS',
      items: [
        { name: 'AI Analyzer', path: '/analyzer', icon: FileSearch },
        { name: 'Student Admin', path: '/student-admin', icon: Users },
      ]
    },
    {
      title: 'COMMUNITY',
      items: [
        { name: 'Discussions', path: '#', icon: MessageSquare },
        { name: 'Support', path: '#', icon: HelpCircle },
        { name: 'Settings', path: '#', icon: Settings },
      ]
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="sidebar-overlay md:hidden" onClick={toggleSidebar}></div>
      )}
      
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__content">
          {sections.map((section, idx) => (
            <div key={idx} className="sidebar__section">
              <h3 className="sidebar__section-title">{section.title}</h3>
              <ul className="sidebar__list">
                {section.items.map((item) => (
                  <li key={item.name} className="sidebar__item">
                    <NavLink 
                      to={item.path} 
                      className={({ isActive }) => 
                        isActive && item.path !== '#' ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
                      }
                      onClick={() => {
                        if (window.innerWidth < 768) {
                          toggleSidebar();
                        }
                      }}
                    >
                      <item.icon size={20} className="sidebar__icon" />
                      <span>{item.name}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
