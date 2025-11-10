import React from 'react';
import ProgressBar from './ProgressBar';
import './ProgressHeader.css';

const ProgressHeader = ({ technologies, categoryStats }) => {
  const total = technologies.length;
  const completed = technologies.filter(t => t.status === 'completed').length;
  const inProgress = technologies.filter(t => t.status === 'in-progress').length;
  const notStarted = technologies.filter(t => t.status === 'not-started').length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="progress-header">
      <div className="progress-stats">
        <div className="stat">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Всего</span>
        </div>
        <div className="stat">
          <span className="stat-value">{completed}</span>
          <span className="stat-label">Изучено</span>
        </div>
        <div className="stat">
          <span className="stat-value">{inProgress}</span>
          <span className="stat-label">В процессе</span>
        </div>
        <div className="stat">
          <span className="stat-value">{notStarted}</span>
          <span className="stat-label">Не начато</span>
        </div>
      </div>
      
      <div className="category-progress">
        <h4>Прогресс по категориям:</h4>
        {Object.entries(categoryStats).map(([category, stats]) => {
          const categoryProgress = stats.total > 0 
            ? Math.round((stats.completed / stats.total) * 100) 
            : 0;
          
          return (
            <div key={category} className="category-progress-item">
              <div className="category-info">
                <span className="category-name">{category}</span>
                <span className="category-stats">
                  {stats.completed}/{stats.total} ({categoryProgress}%)
                </span>
              </div>
              <ProgressBar 
                progress={categoryProgress}
                height={8}
                showPercentage={false}
                color={category === 'frontend' ? '#3b82f6' : '#ef4444'}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressHeader;