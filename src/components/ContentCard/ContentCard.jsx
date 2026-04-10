import React from 'react';
import './ContentCard.css';

const ContentCard = ({ title, action, children, className = '', isEmpty = false, emptyMessage = 'No content available.' }) => {
  return (
    <div className={`content-card ${className}`}>
      {(title || action) && (
        <div className="content-card__header">
          {title && <h2 className="content-card__title">{title}</h2>}
          {action && <div className="content-card__action">{action}</div>}
        </div>
      )}
      
      <div className="content-card__body">
        {isEmpty ? (
          <div className="content-card__empty">
            <p className="content-card__empty-text">{emptyMessage}</p>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
};

export default ContentCard;
