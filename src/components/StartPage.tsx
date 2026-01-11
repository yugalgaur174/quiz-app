import React, { useState } from 'react';

interface StartPageProps {
  onStart: (email: string) => Promise<void>;
}

export const StartPage: React.FC<StartPageProps> = ({ onStart }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await onStart(email);
    } catch (err) {
      setError('Failed to load quiz. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="start-page">
      <div className="start-container">
        <h1>Welcome to the Quiz Challenge</h1>
        <p>Test your knowledge with 15 questions in 30 minutes!</p>
        
        <form onSubmit={handleSubmit} className="start-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email to begin"
              disabled={isLoading}
              required
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" disabled={isLoading} className="start-button">
            {isLoading ? 'Loading Quiz...' : 'Start Quiz'}
          </button>
        </form>
        
        <div className="quiz-info">
          <h3>Quiz Information:</h3>
          <ul>
            <li>15 questions from various categories</li>
            <li>30-minute time limit</li>
            <li>Navigate between questions freely</li>
            <li>Auto-submit when time expires</li>
          </ul>
        </div>
      </div>
    </div>
  );
};