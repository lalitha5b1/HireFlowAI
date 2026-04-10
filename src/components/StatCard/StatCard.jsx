import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './StatCard.css';

const StatCard = ({ label, value, icon: Icon, color, trend, delay }) => {
  const getColors = () => {
    switch(color) {
      case 'blue': return { bg: 'bg-blue-50', text: 'text-blue-600' };
      case 'green': return { bg: 'bg-green-50', text: 'text-green-600' };
      case 'orange': return { bg: 'bg-orange-50', text: 'text-orange-600' };
      case 'red': return { bg: 'bg-red-50', text: 'text-red-600' };
      default: return { bg: 'bg-gray-50', text: 'text-gray-600' };
    }
  };

  const colors = getColors();

  return (
    <div className={`stat-card animate-bounce-in ${delay}`}>
      <div className="stat-card__header">
        <div className={`stat-card__icon-wrapper ${colors.bg} ${colors.text}`}>
          <Icon size={24} />
        </div>
        {trend && (
          <div className={`stat-card__trend ${trend > 0 ? 'stat-card__trend--up' : 'stat-card__trend--down'}`}>
            {trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span className="ml-1">{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
      
      <span className="stat-card__label">{label}</span>
      <h3 className="stat-card__value">{value}</h3>
      
      <div className="stat-card__footer">
        <span className="text-secondary font-bold">+{Math.floor(Math.random() * 5) + 1}</span>
        <span className="text-text-secondary">since yesterday</span>
      </div>

      <Icon className="stat-card__bg-icon" size={80} />
    </div>
  );
};

export default StatCard;
