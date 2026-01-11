import { useState, useEffect, useCallback } from 'react';
import { Question, UserAnswer, QuizState } from '../types/quiz';

// Quiz configuration - 30 minutes as per requirements
const QUIZ_DURATION = 30 * 60; // 30 minutes in seconds

/**
 * Custom hook for managing quiz state and logic
 * Centralizes all quiz-related functionality for better maintainability
 * Uses React hooks pattern for clean state management
 */
export const useQuiz = () => {
  // Main quiz state - single source of truth for all quiz data
  const [quizState, setQuizState] = useState<QuizState>({
    email: '',
    questions: [],
    currentQuestionIndex: 0,
    userAnswers: [],
    visitedQuestions: new Set(), // Set for O(1) lookup performance
    timeRemaining: QUIZ_DURATION,
    isCompleted: false,
    isStarted: false,
  });

  // Timer countdown effect - handles auto-submit requirement
  useEffect(() => {
    // Don't run timer if quiz hasn't started or is already completed
    if (!quizState.isStarted || quizState.isCompleted) return;

    const timer = setInterval(() => {
      setQuizState(prev => {
        // Auto-submit when timer reaches zero (requirement)
        if (prev.timeRemaining <= 1) {
          return { ...prev, timeRemaining: 0, isCompleted: true };
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    // Cleanup timer to prevent memory leaks
    return () => clearInterval(timer);
  }, [quizState.isStarted, quizState.isCompleted]);

  // Page reload warning - prevents accidental quiz loss
  useEffect(() => {
    if (!quizState.isStarted || quizState.isCompleted) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      // Standard browser warning for unsaved changes
      e.returnValue = 'Are you sure you want to leave? Your quiz progress will be lost.';
      return 'Are you sure you want to leave? Your quiz progress will be lost.';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [quizState.isStarted, quizState.isCompleted]);

  // API integration - fetches exactly 15 questions as required
  const fetchQuestions = useCallback(async (): Promise<Question[]> => {
    try {
      // Using the specified API endpoint from requirements
      const response = await fetch('https://opentdb.com/api.php?amount=15');
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error('Failed to fetch questions:', error);
      throw new Error('Failed to load quiz questions');
    }
  }, []);

  // Initialize quiz with user email and questions
  const startQuiz = useCallback(async (email: string) => {
    try {
      const questions = await fetchQuestions();
      setQuizState(prev => ({
        ...prev,
        email,
        questions,
        isStarted: true,
        visitedQuestions: new Set([0]), // Mark first question as visited
      }));
    } catch (error) {
      throw error; // Let component handle the error display
    }
  }, [fetchQuestions]);

  // Direct navigation to specific questions (requirement)
  const navigateToQuestion = useCallback((index: number) => {
    setQuizState(prev => ({
      ...prev,
      currentQuestionIndex: index,
      // Add to visited set for progress tracking
      visitedQuestions: new Set([...prev.visitedQuestions, index]),
    }));
  }, []);

  // Handle answer submission with validation
  const submitAnswer = useCallback((selectedAnswer: string) => {
    setQuizState(prev => {
      const currentQuestion = prev.questions[prev.currentQuestionIndex];
      // Validate against correct_answer as per requirements
      const isCorrect = selectedAnswer === currentQuestion.correct_answer;
      
      const newAnswer: UserAnswer = {
        questionIndex: prev.currentQuestionIndex,
        selectedAnswer,
        isCorrect,
      };

      // Replace existing answer for this question (allow answer changes)
      const updatedAnswers = prev.userAnswers.filter(
        answer => answer.questionIndex !== prev.currentQuestionIndex
      );
      updatedAnswers.push(newAnswer);

      return {
        ...prev,
        userAnswers: updatedAnswers,
      };
    });
  }, []);

  // Manual quiz completion (submit button)
  const completeQuiz = useCallback(() => {
    setQuizState(prev => ({ ...prev, isCompleted: true }));
  }, []);

  // Format timer display as MM:SS
  const formatTime = useCallback((seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }, []);

  // Return all quiz functionality as a clean API
  return {
    quizState,
    startQuiz,
    navigateToQuestion,
    submitAnswer,
    completeQuiz,
    formatTime,
  };
};