
import React from 'react';
import { useTimer } from '../hooks/useTimer';

const formatTime = (time: number) => {
  const milliseconds = `0${(time % 1000) / 10}`.slice(-2);
  const seconds = `0${Math.floor(time / 1000) % 60}`.slice(-2);
  const minutes = `0${Math.floor(time / 60000)}`.slice(-2);
  return `${minutes}:${seconds}:${milliseconds}`;
};

export const Timer: React.FC = () => {
  const { time, isActive, start, pause, reset } = useTimer();

  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
      <h1 className="text-3xl font-bold text-text-primary mb-8">Timer</h1>
      <div className="bg-surface rounded-full w-64 h-64 flex items-center justify-center shadow-lg border-4 border-border">
        <p className="text-5xl font-mono text-text-primary tracking-wider">{formatTime(time)}</p>
      </div>
      <div className="flex space-x-4 mt-8">
        <button
          onClick={isActive ? pause : start}
          className={`px-8 py-3 rounded-lg font-semibold text-white text-lg transition-transform transform hover:scale-105 ${isActive ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-primary hover:bg-primary-focus'}`}
        >
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={reset}
          className="px-8 py-3 rounded-lg font-semibold bg-secondary hover:bg-slate-600 text-white text-lg transition-transform transform hover:scale-105"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
