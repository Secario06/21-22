import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ 
  progress, 
  label = "Прогресс", 
  color = "#4CAF50", 
  animated = true,
  height = 20,
  showPercentage = true 
}) => {
  const progressStyle = {
    width: `${progress}%`,
    backgroundColor: color,
    height: `${height}px`
  };

  const containerStyle = {
    height: `${height}px`
  };

  return (
    <div className="progress-bar-container">
      <div className="progress-bar-header">
        <span className="progress-bar-label">{label}</span>
        {showPercentage && (
          <span className="progress-bar-percentage">{progress}%</span>
        )}
      </div>
      
      <div className="progress-bar-track" style={containerStyle}>
        <div 
          className={`progress-bar-fill ${animated ? 'progress-bar-animated' : ''}`}
          style={progressStyle}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;