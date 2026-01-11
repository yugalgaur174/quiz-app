import React, { useState, useEffect } from 'react';
import { Question, UserAnswer } from '../types/quiz';

/**
 * QuestionDisplay Component
 * 
 * This is a unified component that handles both quiz-taking and results viewing modes.
 * This approach follows DRY principles by avoiding code duplication between separate
 * quiz and results components.
 * 
 * Key Design Decisions:
 * - Single component with mode prop instead of separate components
 * - Shuffles answers once using useMemo to maintain consistent order
 * - Handles both interactive (quiz) and display-only (results) states
 * - Responsive design with mobile-first approach
 */
interface QuestionDisplayProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  userAnswer?: UserAnswer;
  mode: 'quiz' | 'results'; // Determines if component is interactive or display-only
  onAnswerSelect?: (answer: string) => void; // Only used in quiz mode
  onNext: () => void;
  onPrevious: () => void;
  onComplete?: () => void; // Only used in quiz mode for last question
}

export const QuestionDisplay: React.FC<QuestionDisplayProps> = ({
  question,
  questionIndex,
  totalQuestions,
  userAnswer,
  mode,
  onAnswerSelect,
  onNext,
  onPrevious,
  onComplete,
}) => {
  // Local state for selected answer (only used in quiz mode)
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');

  /**
   * Answer Shuffling Logic
   * 
   * We combine correct and incorrect answers and shuffle them once per question.
   * Using useMemo ensures the order stays consistent during re-renders, which is
   * crucial for user experience - answers shouldn't jump around when navigating.
   * 
   * The Fisher-Yates shuffle algorithm ensures fair randomization.
   */
  const allAnswers = React.useMemo(() => {
    const answers = [...question.incorrect_answers, question.correct_answer];
    // Fisher-Yates shuffle algorithm for fair randomization
    for (let i = answers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [answers[i], answers[j]] = [answers[j], answers[i]];
    }
    return answers;
  }, [question]);

  /**
   * Answer State Management
   * 
   * In quiz mode, we restore the user's previous answer when navigating back to a question.
   * This ensures users don't lose their selections when moving between questions.
   * In results mode, we don't need local state since it's display-only.
   */
  useEffect(() => {
    if (mode === 'quiz') {
      setSelectedAnswer(userAnswer?.selectedAnswer || '');
    }
  }, [userAnswer, questionIndex, mode]);

  /**
   * Answer Selection Handler
   * 
   * Only active in quiz mode. Updates both local state (for immediate UI feedback)
   * and calls parent callback to persist the answer in the main quiz state.
   */
  const handleAnswerChange = (answer: string) => {
    if (mode === 'quiz' && onAnswerSelect) {
      setSelectedAnswer(answer);
      onAnswerSelect(answer);
    }
  };

  /**
   * HTML Decoding Utility
   * 
   * The Open Trivia DB API returns HTML-encoded text (e.g., &quot; for quotes).
   * This function safely decodes HTML entities for proper display.
   */
  const decodeHtml = (html: string) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  /**
   * Answer Status Classification (Results Mode)
   * 
   * Determines visual styling for each answer option in results mode:
   * - 'correct': The right answer (always shown in green)
   * - 'incorrect': User's wrong selection (shown in red)
   * - 'neutral': Other options (default styling)
   */
  const getAnswerStatus = (answer: string) => {
    if (mode === 'results') {
      if (answer === question.correct_answer) return 'correct';
      if (userAnswer && answer === userAnswer.selectedAnswer && !userAnswer.isCorrect) return 'incorrect';
      return 'neutral';
    }
    return '';
  };

  // Navigation and status helpers
  const isLastQuestion = questionIndex === totalQuestions - 1;
  const isAnswered = !!userAnswer;
  const isCorrect = userAnswer?.isCorrect || false;

  /**
   * Header Styling Logic (Results Mode)
   * 
   * In results mode, the question header gets color-coded based on user performance:
   * - Green for correct answers
   * - Red for incorrect answers  
   * - Gray for unanswered questions
   */
  const getHeaderClass = () => {
    if (mode === 'results') {
      if (isAnswered) {
        return isCorrect ? 'correct-header' : 'incorrect-header';
      }
      return 'unanswered-header';
    }
    return '';
  };

  return (
    <div className={mode === 'results' ? 'results-question-display' : 'question-display'}>
      {/* 
        Question Header Section
        
        Mobile-optimized layout with question number on first line,
        category/difficulty/status on second line to prevent text overflow.
        In results mode, header gets color-coded based on answer correctness.
      */}
      <div className={`question-header ${getHeaderClass()}`}>
        <div className="question-info">
          <span className="question-number">Question {questionIndex + 1} of {totalQuestions}</span>
          <div className="question-meta-row">
            <div className="question-category-difficulty">
              <span className="question-category">{question.category}</span>
              <span className={`question-difficulty ${question.difficulty}`}>
                {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
              </span>
            </div>
            {/* Results mode shows answer status indicators */}
            {mode === 'results' && (
              <span className="result-indicator">
                {!isAnswered && '❓ Not Answered'}
                {isAnswered && isCorrect && '✅ Correct'}
                {isAnswered && !isCorrect && '❌ Incorrect'}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="question-content">
        <h2 className="question-text">{decodeHtml(question.question)}</h2>

        {/* 
          Answer Options Section
          
          Renders differently based on mode:
          - Quiz mode: Interactive radio buttons for selection
          - Results mode: Static display with visual indicators for correct/incorrect
        */}
        <div className="answers-container">
          {allAnswers.map((answer, index) => (
            mode === 'quiz' ? (
              // Quiz Mode: Interactive radio button selection
              <label key={index} className="answer-option">
                <input
                  type="radio"
                  name={`question-${questionIndex}`}
                  value={answer}
                  checked={selectedAnswer === answer}
                  onChange={() => handleAnswerChange(answer)}
                />
                <span className="answer-text">{decodeHtml(answer)}</span>
              </label>
            ) : (
              // Results Mode: Static display with visual feedback
              <div key={index} className={`answer-option results ${getAnswerStatus(answer)}`}>
                <div className="answer-indicator">
                  {/* Show correct answer indicator */}
                  {answer === question.correct_answer && '✅'}
                  {/* Show incorrect user selection indicator (only if it's not the correct answer) */}
                  {userAnswer && answer === userAnswer.selectedAnswer && answer !== question.correct_answer && '❌'}
                </div>
                <span className="answer-text">{decodeHtml(answer)}</span>
              </div>
            )
          ))}
        </div>

        {/* 
          Results Summary Section (Results Mode Only)
          
          Shows a clear comparison between user's answer and correct answer.
          Handles both answered and unanswered questions appropriately.
        */}
        {mode === 'results' && (
          <>
            {userAnswer ? (
              <div className="answer-summary">
                <div className="summary-row">
                  <span className="summary-label">Your Answer:</span>
                  <span className={`summary-value ${isCorrect ? 'correct' : 'incorrect'}`}>
                    {decodeHtml(userAnswer.selectedAnswer)}
                  </span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Correct Answer:</span>
                  <span className="summary-value correct">
                    {decodeHtml(question.correct_answer)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="answer-summary">
                <div className="summary-row">
                  <span className="summary-label">You didn't answer this question</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Correct Answer:</span>
                  <span className="summary-value correct">
                    {decodeHtml(question.correct_answer)}
                  </span>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* 
        Navigation Section
        
        Adaptive navigation based on mode and position:
        - Quiz mode: Previous/Next with Complete Quiz on last question
        - Results mode: Previous/Next for reviewing answers
        - Removed "Answer saved" indicator as requested to prevent UI conflicts
      */}
      <div className="question-navigation">
        <button
          onClick={onPrevious}
          disabled={questionIndex === 0}
          className="nav-button previous"
        >
          Previous
        </button>

        <div className="nav-center">
          {/* Removed answer saved indicator to prevent mobile layout conflicts */}
        </div>

        {mode === 'quiz' ? (
          isLastQuestion ? (
            <button
              onClick={onComplete}
              className="nav-button complete"
            >
              Complete Quiz
            </button>
          ) : (
            <button
              onClick={onNext}
              className="nav-button next"
            >
              Next
            </button>
          )
        ) : (
          <button
            onClick={onNext}
            disabled={questionIndex === totalQuestions - 1}
            className="nav-button next"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};