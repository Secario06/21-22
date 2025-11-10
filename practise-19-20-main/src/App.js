import React, { useState } from 'react';
import './App.css';
import useTechnologies from './hooks/useTechnologies';
import ProgressBar from './components/ProgressBar';
import TechnologyCard from './components/TechnologyCard';
import QuickActions from './components/QuickActions';
import ProgressHeader from './components/ProgressHeader';
import TechnologyFilter from './components/TechnologyFilter';
import SearchBox from './components/SearchBox';

function App() {
  const { 
    technologies, 
    updateStatus, 
    updateNotes, 
    markAllCompleted, 
    resetAllStatuses, 
    progress,
    categoryStats 
  } = useTechnologies();

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Комбинированная фильтрация
  const filteredTechnologies = technologies.filter(tech => {
    const matchesSearch = searchQuery === '' || 
      tech.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.notes.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = activeFilter === 'all' || tech.status === activeFilter;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-content">
          <h1>🚀 Трекер изучения технологий</h1>
          <p>Отслеживайте ваш прогресс в реальном времени</p>
          
          <div className="main-progress">
            <ProgressBar 
              progress={progress}
              label="Общий прогресс изучения"
              color="#8b5cf6"
              animated={true}
              height={16}
              showPercentage={true}
            />
          </div>
        </div>
      </header>

      <div className="app-content">
        <ProgressHeader 
          technologies={technologies} 
          categoryStats={categoryStats}
        />
        
        <QuickActions 
          onMarkAllCompleted={markAllCompleted}
          onResetAll={resetAllStatuses}
          technologies={technologies}
        />
        
        <SearchBox 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          resultsCount={filteredTechnologies.length}
          totalCount={technologies.length}
        />
        
        <TechnologyFilter 
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          technologies={technologies}
        />
        
        <main className="app-main">
          <div className="technologies-grid">
            {filteredTechnologies.map(tech => (
              <TechnologyCard
                key={tech.id}
                technology={tech}
                onStatusChange={updateStatus}
                onNotesChange={updateNotes}
              />
            ))}
          </div>
          
          {filteredTechnologies.length === 0 && (
            <div className="empty-state">
              <h3>🚫 Ничего не найдено</h3>
              <p>Попробуйте изменить поисковый запрос или фильтр</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;