import { useState } from 'react';
import { useQuiz } from './hooks/useQuiz';
import { StartPage } from './components/StartPage';
import { Timer } from './components/Timer';
import { QuestionOverview } from './components/QuestionOverview';
import { QuestionDisplay } from './components/QuestionDisplay';
import { QuizComplete } from './components/QuizComplete';
import { SubmitQuizSection } from './components/SubmitQuizSection';
import { ConfirmationDialog } from './components/ConfirmationDialog';
import './App.css';

/**
 * Main App Component - Quiz Application Entry Point
 * 
 * Architecture Decision: Single-page application with conditional rendering
 * - Avoids complex routing for simple quiz flow
 * - Maintains state throughout quiz session
 * - Provides smooth user experience without page reloads
 */
function App() {
  // Local UI state for dialogs and mobile behavior
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showDetailedResults, setShowDetailedResults] = useState(false);
  
  // Quiz logic and state from custom hook
  const {
    quizState,
    startQuiz,
    navigateToQuestion,
    submitAnswer,
    completeQuiz,
    formatTime,
  } = useQuiz();

  // Event handlers with clear naming for maintainability
  const handleRestart = () => {
    setShowDetailedResults(false);
    window.location.reload(); // Simple restart - resets all state
  };

  const handleCheckAttempts = () => {
    setShowDetailedResults(true); // Mobile: switch from summary to detailed view
  };

  // Enhanced navigation that auto-shows detailed results
  const handleQuestionNavigate = (index: number) => {
    setShowDetailedResults(true); // Ensure detailed view is shown
    navigateToQuestion(index);
  };

  const handleNext = () => {
    if (quizState.currentQuestionIndex < quizState.questions.length - 1) {
      navigateToQuestion(quizState.currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (quizState.currentQuestionIndex > 0) {
      navigateToQuestion(quizState.currentQuestionIndex - 1);
    }
  };

  const handleSubmitClick = () => {
    setShowConfirmDialog(true); // Show confirmation before final submit
  };

  const handleConfirmSubmit = () => {
    setShowConfirmDialog(false);
    completeQuiz();
    // UX Enhancement: Auto-navigate to Question 1 for immediate results review
    navigateToQuestion(0);
    setShowDetailedResults(true);
  };

  const handleCancelSubmit = () => {
    setShowConfirmDialog(false); // Return to quiz without submitting
  };

  // Derived state for cleaner component props
  const answeredQuestions = new Set(
    quizState.userAnswers.map(answer => answer.questionIndex)
  );

  const currentUserAnswer = quizState.userAnswers.find(
    answer => answer.questionIndex === quizState.currentQuestionIndex
  );

  const correctAnswers = quizState.userAnswers.filter(answer => answer.isCorrect).length;

  // Conditional rendering based on quiz state
  // Pattern: Early returns for different app states
  if (!quizState.isStarted) {
    return <StartPage onStart={startQuiz} />;
  }

  // Main quiz interface - works for both active quiz and results
  return (
    <div className="app">
      {/* Header: Timer during quiz, Results summary after completion */}
      <header className="app-header">
        {!quizState.isCompleted ? (
          <Timer
            timeRemaining={quizState.timeRemaining}
            formatTime={formatTime}
          />
        ) : (
          <QuizComplete
            email={quizState.email}
            correctAnswers={correctAnswers}
            totalQuestions={quizState.questions.length}
            onRestart={handleRestart}
          />
        )}
      </header>

      <div className="app-content">
        {/* Sidebar: Navigation and controls */}
        <aside className="sidebar">
          {!quizState.isCompleted ? (
            // Quiz mode: Question overview + Submit section
            <>
              <QuestionOverview
                totalQuestions={quizState.questions.length}
                currentQuestionIndex={quizState.currentQuestionIndex}
                mode="quiz"
                visitedQuestions={quizState.visitedQuestions}
                answeredQuestions={answeredQuestions}
                onNavigate={navigateToQuestion}
              />
              
              <SubmitQuizSection
                onSubmit={handleSubmitClick}
                answeredCount={answeredQuestions.size}
                totalQuestions={quizState.questions.length}
              />
            </>
          ) : (
            // Results mode: Results overview with mobile-responsive behavior
            <QuestionOverview
              totalQuestions={quizState.questions.length}
              currentQuestionIndex={quizState.currentQuestionIndex}
              mode="results"
              userAnswers={quizState.userAnswers}
              correctAnswers={correctAnswers}
              showDetailedResults={showDetailedResults}
              onNavigate={handleQuestionNavigate}
              onCheckAttempts={handleCheckAttempts}
              onRestart={handleRestart}
            />
          )}
        </aside>

        {/* Main content: Question display */}
        <main className="main-content">
          {quizState.questions.length > 0 && (
            <>
              {!quizState.isCompleted ? (
                // Active quiz: Interactive question display
                <QuestionDisplay
                  question={quizState.questions[quizState.currentQuestionIndex]}
                  questionIndex={quizState.currentQuestionIndex}
                  totalQuestions={quizState.questions.length}
                  userAnswer={currentUserAnswer}
                  mode="quiz"
                  onAnswerSelect={submitAnswer}
                  onNext={handleNext}
                  onPrevious={handlePrevious}
                  onComplete={handleSubmitClick}
                />
              ) : (
                // Results: Show detailed results only when requested (mobile UX)
                showDetailedResults && (
                  <QuestionDisplay
                    question={quizState.questions[quizState.currentQuestionIndex]}
                    questionIndex={quizState.currentQuestionIndex}
                    totalQuestions={quizState.questions.length}
                    userAnswer={currentUserAnswer}
                    mode="results"
                    onNext={handleNext}
                    onPrevious={handlePrevious}
                  />
                )
              )}
            </>
          )}
        </main>
      </div>

      {/* Confirmation dialog for quiz submission */}
      <ConfirmationDialog
        isOpen={showConfirmDialog}
        onClose={handleCancelSubmit}
        onConfirm={handleConfirmSubmit}
        totalQuestions={quizState.questions.length}
        answeredCount={answeredQuestions.size}
        visitedCount={quizState.visitedQuestions.size}
      />
    </div>
  );
}

export default App;
