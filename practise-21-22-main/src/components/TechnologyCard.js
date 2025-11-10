import React, { useState } from 'react';
import './TechnologyCard.css';
import TechnologyNotes from './TechnologyNotes';

const TechnologyCard = ({ technology, onStatusChange, onNotesChange }) => {
  const [showNotes, setShowNotes] = useState(false);
  const { id, title, description, status, notes, category } = technology;

  const handleClick = () => {
    const statusOrder = ['not-started', 'in-progress', 'completed'];
    const currentIndex = statusOrder.indexOf(status);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    const nextStatus = statusOrder[nextIndex];
    onStatusChange(id, nextStatus);
  };

  const handleNotesToggle = (e) => {
    e.stopPropagation();
    setShowNotes(!showNotes);
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'completed': return '✅';
      case 'in-progress': return '🔄';
      case 'not-started': return '⏳';
      default: return '📝';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'completed': return 'Изучено';
      case 'in-progress': return 'В процессе';
      case 'not-started': return 'Не начато';
      default: return 'Не определено';
    }
  };

  const getCategoryColor = () => {
    switch (category) {
      case 'frontend': return '#3b82f6';
      case 'backend': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div 
      className={`technology-card technology-card--${status}`}
      onClick={handleClick}
    >
      <div className="technology-card__header">
        <div className="tech-title-section">
          <h3 className="technology-card__title">{title}</h3>
          <span 
            className="tech-category-badge"
            style={{ backgroundColor: getCategoryColor() }}
          >
            {category}
          </span>
        </div>
        <span className="technology-card__status-icon">{getStatusIcon()}</span>
      </div>
      
      <p className="technology-card__description">{description}</p>
      
      <div className="technology-card__notes-section">
        <button 
          className="notes-toggle-btn"
          onClick={handleNotesToggle}
          title={showNotes ? "Скрыть заметки" : "Показать заметки"}
        >
          📝 {notes ? `Заметка (${notes.length} симв.)` : 'Добавить заметку'}
        </button>
        
        {showNotes && (
          <TechnologyNotes 
            notes={notes}
            onNotesChange={(newNotes) => onNotesChange(id, newNotes)}
          />
        )}
      </div>
      
      <div className="technology-card__footer">
        <span className={`technology-card__status technology-card__status--${status}`}>
          {getStatusText()}
        </span>
      </div>
    </div>
  );
};

export default TechnologyCard;