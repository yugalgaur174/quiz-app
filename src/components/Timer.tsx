import React from 'react';

interface TimerProps {
  timeRemaining: number;
  formatTime: (seconds: number) => string;
}

export const Timer: React.FC<TimerProps> = ({ timeRemaining, formatTime }) => {
  const isLowTime = timeRemaining <= 300; // 5 minutes or less
  const isCriticalTime = timeRemaining <= 60; // 1 minute or less

  return (
    <div className={`timer ${isLowTime ? 'low-time' : ''} ${isCriticalTime ? 'critical-time' : ''}`}>
      <span className="timer-label">Quiz Timer</span>
      <div className="timer-content">
        <div className="timer-clock">
          <div className="clock-marks">
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
            <div className="clock-mark"></div>
          </div>
          <div className="clock-hand hour"></div>
          <div className="clock-hand minute"></div>
          <div className="clock-hand second"></div>
        </div>
        <span className="timer-value">{formatTime(timeRemaining)}</span>
      </div>
    </div>
  );
};