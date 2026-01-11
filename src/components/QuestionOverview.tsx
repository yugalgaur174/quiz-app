import React from 'react';
import { UserAnswer } from '../types/quiz';

/**
 * QuestionOverview Component
 * 
 * Another unified component that serves dual purposes to follow DRY principles:
 * 1. Quiz Mode: Shows navigation grid with question status (visited/answered/current)
 * 2. Results Mode: Shows results grid with score summary and performance indicators
 * 
 * Key Design Decisions:
 * - Single component handles both quiz navigation and results display
 * - Mobile-first responsive design with different layouts for mobile/desktop
 * - Color-coded status indicators for quick visual feedback
 * - Integrated score display in results mode
 */
interface QuestionOverviewProps {
  totalQuestions: number;
  currentQuestionIndex: number;
  mode: 'quiz' | 'results'; // Determines component behavior and styling
  
  // Quiz mode specific props - track user progress
  visitedQuestions?: Set<number>;
  answeredQuestions?: Set<number>;
  
  // Results mode specific props - show performance data
  userAnswers?: UserAnswer[];
  correctAnswers?: number;
  showDetailedResults?: boolean; // Controls mobile results flow
  
  // Common functionality
  onNavigate: (index: number) => void; // Navigate to specific question
  onCheckAttempts?: () => void; // Mobile results: show detailed view
  onRestart?: () => void; // Start new quiz
}

export const QuestionOverview: React.FC<QuestionOverviewProps> = ({
  totalQuestions,
  currentQuestionIndex,
  mode,
  visitedQuestions,
  answeredQuestions,
  userAnswers,
  correctAnswers,
  showDetailedResults,
  onNavigate,
  onCheckAttempts,
  onRestart,
}) => {
  // Calculate performance metrics for results mode
  const percentage = correctAnswers ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

  /**
   * Score Label Generation
   * 
   * Provides encouraging feedback based on performance percentage.
   * Thresholds chosen to be motivating while maintaining realistic expectations.
   */
  const getScoreLabel = (percentage: number) => {
    if (percentage >= 80) return 'Excellent!';
    if (percentage >= 60) return 'Good Job!';
    if (percentage >= 40) return 'Not Bad!';
    return 'Keep Practicing!';
  };

  /**
   * Question Status Classification
   * 
   * Determines the visual state of each question button in the grid.
   * 
   * Quiz Mode States:
   * - 'current': Currently active question (highlighted)
   * - 'answered': Question has been answered (green)
   * - 'visited': Question was viewed but not answered (yellow)
   * - 'unvisited': Question not yet seen (gray)
   * 
   * Results Mode States:
   * - 'correct': Answer was correct (green)
   * - 'incorrect': Answer was wrong or not provided (red)
   * 
   * Note: In results mode, unanswered questions are treated as incorrect
   * since they contribute to the final score calculation.
   */
  const getQuestionStatus = (index: number) => {
    if (mode === 'quiz') {
      if (index === currentQuestionIndex) return 'current';
      if (answeredQuestions?.has(index)) return 'answered';
      if (visitedQuestions?.has(index)) return 'visited';
      return 'unvisited';
    } else {
      // Results mode: classify based on correctness
      const userAnswer = userAnswers?.find(answer => answer.questionIndex === index);
      if (userAnswer) {
        return userAnswer.isCorrect ? 'correct' : 'incorrect';
      }
      return 'incorrect'; // Treat unanswered as incorrect for scoring
    }
  };

  // Helper to identify current question for additional styling
  const isCurrent = (index: number) => index === currentQuestionIndex;

  // Dynamic title based on component mode
  const getTitle = () => {
    return mode === 'quiz' ? 'Question Overview' : 'Quiz Results';
  };

  /**
   * Legend Configuration
   * 
   * Provides different legend items based on mode to help users understand
   * the color coding system. Essential for accessibility and user experience.
   */
  const getLegendItems = () => {
    if (mode === 'quiz') {
      return [
        { color: 'current', label: 'Current' },
        { color: 'answered', label: 'Answered' },
        { color: 'visited', label: 'Visited' },
        { color: 'unvisited', label: 'Not Visited' }
      ];
    } else {
      return [
        { color: 'correct', label: 'Correct' },
        { color: 'incorrect', label: 'Incorrect' }
      ];
    }
  };

  return (
    <div className={mode === 'quiz' ? 'question-overview' : 'results-overview'}>
      <h3>{getTitle()}</h3>
      
      {/* 
        Question/Results Grid
        
        Interactive grid of numbered buttons representing each question.
        - Quiz mode: Shows progress and allows navigation
        - Results mode: Shows performance and allows review
        
        All buttons are clickable for direct navigation to specific questions.
      */}
      <div className={mode === 'quiz' ? 'question-grid' : 'results-grid'}>
        {Array.from({ length: totalQuestions }, (_, index) => (
          <button
            key={index}
            className={`${mode === 'quiz' ? 'question-button' : 'result-button'} ${getQuestionStatus(index)} ${isCurrent(index) ? 'current' : ''}`}
            onClick={() => onNavigate(index)}
            title={`Question ${index + 1}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
      
      {/* 
        Status Legend
        
        Visual guide explaining the color coding system.
        Different legends for quiz vs results mode to match their respective states.
      */}
      <div className={mode === 'quiz' ? 'legend' : 'results-legend'}>
        {getLegendItems().map((item) => (
          <div key={item.color} className="legend-item">
            <span className={`legend-color ${item.color}`}></span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* 
        Score Summary Section (Results Mode Only)
        
        Displays performance metrics in an attractive, easy-to-read format.
        Positioned in sidebar as requested, above the results grid.
        Includes percentage, fraction, and encouraging feedback.
      */}
      {mode === 'results' && correctAnswers !== undefined && (
        <div className="score-summary">
          <div className="score-display">
            <div className="score-circle">
              <span className="score-percentage">{percentage}%</span>
            </div>
          </div>
          <div className="score-info">
            <p className="score-text">{correctAnswers} out of {totalQuestions} correct</p>
            <p className="score-label">{getScoreLabel(percentage)}</p>
          </div>
        </div>
      )}

      {/* 
        Mobile Results Actions (Results Mode Only)
        
        Mobile-specific UI flow: Show summary first, then detailed results on demand.
        This prevents overwhelming mobile users with too much information at once.
        Only shown when detailed results are not yet visible.
      */}
      {mode === 'results' && !showDetailedResults && onCheckAttempts && onRestart && (
        <div className="mobile-results-actions">
          <button onClick={onCheckAttempts} className="check-attempts-button">
            📝 Check Attempts
          </button>
          <button onClick={onRestart} className="mobile-restart-button">
            🔄 Take Another Quiz
          </button>
        </div>
      )}
    </div>
  );
};