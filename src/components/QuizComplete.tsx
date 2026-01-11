import React from 'react';

interface QuizCompleteProps {
  email: string;
  correctAnswers: number;
  totalQuestions: number;
  onRestart: () => void;
}

export const QuizComplete: React.FC<QuizCompleteProps> = ({ email, onRestart }) => {
  return (
    <div className="quiz-complete">
      <div className="quiz-complete-content">
        <h1>Quiz Complete</h1>
        <p className="results-email">Results for: {email}</p>
      </div>
      <button onClick={onRestart} className="retry-button">
        Take Another Quiz
      </button>
    </div>
  );
};