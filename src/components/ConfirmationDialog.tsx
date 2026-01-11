import React from 'react';

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  totalQuestions: number;
  answeredCount: number;
  visitedCount: number;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  totalQuestions,
  answeredCount,
  visitedCount,
}) => {
  if (!isOpen) return null;

  const notVisitedCount = totalQuestions - visitedCount;
  const visitedButNotAnswered = visitedCount - answeredCount;

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <div className="dialog-header-content">
            <h2>Submit Quiz Confirmation</h2>
            <p>Are you sure you want to submit your quiz? This action cannot be undone.</p>
          </div>
          <button className="dialog-close-button" onClick={onClose} aria-label="Close dialog">
            ✕
          </button>
        </div>
        
        <div className="dialog-content">
          <div className="quiz-status">
            <div className="status-item answered">
              <div className="status-number">{answeredCount}</div>
              <div className="status-label">Answered</div>
            </div>
            
            <div className="status-item visited">
              <div className="status-number">{visitedButNotAnswered}</div>
              <div className="status-label">Visited Only</div>
            </div>
            
            <div className="status-item not-visited">
              <div className="status-number">{notVisitedCount}</div>
              <div className="status-label">Not Visited</div>
            </div>
          </div>

          {(notVisitedCount > 0 || visitedButNotAnswered > 0) && (
            <div className="warning-message">
              <strong>Warning:</strong> You have {notVisitedCount > 0 && `${notVisitedCount} unvisited question${notVisitedCount > 1 ? 's' : ''}`}
              {notVisitedCount > 0 && visitedButNotAnswered > 0 && ' and '}
              {visitedButNotAnswered > 0 && `${visitedButNotAnswered} unanswered question${visitedButNotAnswered > 1 ? 's' : ''}`}.
              These will be marked as incorrect.
            </div>
          )}
        </div>

        <div className="dialog-actions">
          <button className="dialog-button cancel" onClick={onClose}>
            Continue Quiz
          </button>
          <button className="dialog-button confirm" onClick={onConfirm}>
            Submit Quiz
          </button>
        </div>
      </div>
    </div>
  );
};