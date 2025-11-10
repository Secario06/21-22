import React from 'react';
import './SearchBox.css';

const SearchBox = ({ searchQuery, onSearchChange, resultsCount, totalCount }) => {
  return (
    <div className="search-box">
      <div className="search-header">
        <h3 className="search-title">🔍 Поиск технологий</h3>
        <div className="search-stats">
          Найдено: <span className="results-count">{resultsCount}</span> из {totalCount}
        </div>
      </div>
      
      <div className="search-input-container">
        <input
          type="text"
          placeholder="Ищите по названию, описанию или заметкам..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button 
            className="clear-search-btn"
            onClick={() => onSearchChange('')}
            title="Очистить поиск"
          >
            ✕
          </button>
        )}
      </div>
      
      {searchQuery && (
        <div className="search-results-info">
          Результаты поиска по: "<strong>{searchQuery}</strong>"
        </div>
      )}
    </div>
  );
};

export default SearchBox;