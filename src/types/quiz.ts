/**
 * Quiz Type Definitions
 * 
 * This file defines the core data structures for the quiz application.
 * These interfaces ensure type safety throughout the application and
 * provide clear contracts for data flow between components.
 */

/**
 * Question Interface
 * 
 * Represents a single quiz question from the Open Trivia Database API.
 * The API returns questions with HTML-encoded text that needs decoding
 * before display.
 * 
 * Fields match the API response structure exactly to avoid transformation overhead.
 */
export interface Question {
  type: 'multiple' | 'boolean';        // Question format (we use 'multiple' for this app)
  difficulty: 'easy' | 'medium' | 'hard'; // Difficulty level for display
  category: string;                    // Subject category (e.g., "Science", "History")
  question: string;                    // The actual question text (HTML-encoded)
  correct_answer: string;              // The right answer (HTML-encoded)
  incorrect_answers: string[];         // Array of wrong answers (HTML-encoded)
}

/**
 * QuizResponse Interface
 * 
 * Wrapper for the API response from Open Trivia Database.
 * The response_code indicates success (0) or various error conditions.
 */
export interface QuizResponse {
  response_code: number;               // 0 = success, other values indicate errors
  results: Question[];                 // Array of question objects
}

/**
 * UserAnswer Interface
 * 
 * Tracks a user's response to a specific question.
 * This is our internal representation for storing and evaluating answers.
 * 
 * Design decision: Store both the selected answer and correctness flag
 * to avoid recalculating correctness during results display.
 */
export interface UserAnswer {
  questionIndex: number;               // Which question this answer belongs to (0-based)
  selectedAnswer: string;              // The answer text the user selected
  isCorrect: boolean;                  // Whether the selected answer is correct
}

/**
 * QuizState Interface
 * 
 * Central state object that manages the entire quiz session.
 * This represents all the data needed to track quiz progress and state.
 * 
 * Design decisions:
 * - Use Set for visitedQuestions for O(1) lookup performance
 * - Store timeRemaining in seconds for easy countdown logic
 * - Separate isStarted and isCompleted flags for clear state management
 */
export interface QuizState {
  email: string;                       // User's email address (required to start)
  questions: Question[];               // All 15 questions fetched from API
  currentQuestionIndex: number;        // Currently displayed question (0-based)
  userAnswers: UserAnswer[];           // All user responses so far
  visitedQuestions: Set<number>;       // Questions user has navigated to
  timeRemaining: number;               // Countdown timer in seconds (starts at 1800 = 30 min)
  isCompleted: boolean;                // Whether quiz has been submitted/finished
  isStarted: boolean;                  // Whether user has begun the quiz
}