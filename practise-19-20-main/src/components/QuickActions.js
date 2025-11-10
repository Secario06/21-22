import React, { useState } from 'react';
import Modal from './Modal';
import './QuickActions.css';

const QuickActions = ({ 
  onMarkAllCompleted, 
  onResetAll, 
  technologies,
  onExportData 
}) => {
  const [showExportModal, setShowExportModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);

  const handleExport = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      totalTechnologies: technologies.length,
      completedTechnologies: technologies.filter(t => t.status === 'completed').length,
      technologies: technologies
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    
    // Создаем blob и скачиваем файл
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tech-tracker-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setShowExportModal(true);
  };

  const handleConfirmAction = (action) => {
    setConfirmAction(action);
    setShowConfirmModal(true);
  };

  const executeAction = () => {
    if (confirmAction === 'complete') {
      onMarkAllCompleted();
    } else if (confirmAction === 'reset') {
      onResetAll();
    }
    setShowConfirmModal(false);
    setConfirmAction(null);
  };

  const getCompletedCount = () => technologies.filter(t => t.status === 'completed').length;
  const getTotalCount = () => technologies.length;

  return (
    <div className="quick-actions">
      <h3 className="quick-actions-title">⚡ Быстрые действия</h3>
      
      <div className="action-buttons">
        <button 
          onClick={() => handleConfirmAction('complete')}
          className="action-btn action-btn-success"
          disabled={getCompletedCount() === getTotalCount()}
        >
          <span className="action-icon">✅</span>
          Отметить все как выполненные
          <span className="action-count">{getCompletedCount()}/{getTotalCount()}</span>
        </button>
        
        <button 
          onClick={() => handleConfirmAction('reset')}
          className="action-btn action-btn-warning"
          disabled={getCompletedCount() === 0}
        >
          <span className="action-icon">🔄</span>
          Сбросить все статусы
        </button>
        
        <button 
          onClick={handleExport}
          className="action-btn action-btn-info"
        >
          <span className="action-icon">📤</span>
          Экспорт данных
        </button>
      </div>

      {/* Модальное окно подтверждения */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Подтверждение действия"
        size="sm"
      >
        <div className="confirm-modal-content">
          <p>
            {confirmAction === 'complete' 
              ? 'Вы уверены, что хотите отметить все технологии как выполненные?'
              : 'Вы уверены, что хотите сбросить все статусы?'
            }
          </p>
          <div className="confirm-modal-actions">
            <button 
              onClick={() => setShowConfirmModal(false)}
              className="btn btn-secondary"
            >
              Отмена
            </button>
            <button 
              onClick={executeAction}
              className={confirmAction === 'complete' ? 'btn btn-success' : 'btn btn-warning'}
            >
              {confirmAction === 'complete' ? 'Да, отметить все' : 'Да, сбросить'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Модальное окно экспорта */}
      <Modal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        title="Экспорт данных завершен"
        size="sm"
      >
        <div className="export-modal-content">
          <div className="export-success-icon">📥</div>
          <p>Данные успешно экспортированы и скачаны!</p>
          <p className="export-info">
            Файл содержит информацию о {technologies.length} технологиях, 
            из которых {getCompletedCount()} изучено.
          </p>
          <button 
            onClick={() => setShowExportModal(false)}
            className="btn btn-primary"
          >
            Закрыть
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default QuickActions;