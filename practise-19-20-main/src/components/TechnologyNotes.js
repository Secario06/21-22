import React from 'react';
import './TechnologyNotes.css';

const TechnologyNotes = ({ notes, onNotesChange, techId }) => {
  const handleChange = (e) => {
    onNotesChange(e.target.value);
  };

  return (
    <div className="notes-section">
      <h4 className="notes-title">📋 Мои заметки:</h4>
      <textarea
        value={notes}
        onChange={handleChange}
        placeholder="Записывайте сюда важные моменты, ссылки, идеи..."
        rows="4"
        className="notes-textarea"
        onClick={(e) => e.stopPropagation()} // Предотвращаем клик по карточке
      />
      <div className="notes-info">
        <span className="notes-hint">
          {notes.length > 0 
            ? `✅ Сохранено (${notes.length} символов)` 
            : '💡 Добавьте свои заметки...'
          }
        </span>
        <span className="notes-counter">
          {notes.length}/500
        </span>
      </div>
    </div>
  );
};

export default TechnologyNotes;