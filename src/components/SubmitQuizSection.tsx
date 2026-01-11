import React from 'react';

/**
 * SubmitQuizSection Component
 * 
 * Simple component that provides quiz submission functionality in the sidebar.
 * Shows progress indicator and submit button.
 * 
 * Design decisions:
 * - Minimal component focused on single responsibility
 * - Progress indicator helps users understand completion status
 * - Styled to match overall app design system
 */
interface SubmitQuizSectionProps {
  onSubmit: () => void;                // Callback to trigger quiz submission
  answeredCount: number;               // Number of questions user has answered
  totalQuestions: number;              // Total questions in quiz (always 15)
}

export const SubmitQuizSection: React.FC<SubmitQuizSectionProps> = ({
  onSubmit,
  answeredCount,
  totalQuestions,
}) => {
  return (
    <div className="submit-quiz-section">
      <h3>Submit Quiz</h3>
      {/* 
        Progress Indicator
        
        Shows users how many questions they've answered out of the total.
        Helps users gauge their completion status before submitting.
      */}
      <p style={{ marginBottom: '1rem', fontSize: '0.9rem', color: '#666' }}>
        {answeredCount} of {totalQuestions} questions answered
      </p>
      {/* 
        Submit Button
        
        Triggers the quiz submission process, which will show a confirmation
        dialog before actually submitting. This prevents accidental submissions.
      */}
      <button 
        className="submit-quiz-button"
        onClick={onSubmit}
      >
        Submit Quiz
      </button>
    </div>
  );
};