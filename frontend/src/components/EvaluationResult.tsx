'use client';

import React from 'react';

type EvaluationResultProps = {
  score: number;
  strengths: string[];
  weaknesses: string[];
  improvedAnswer: string;
};

export default function EvaluationResult({
  score,
  strengths,
  weaknesses,
  improvedAnswer,
}: EvaluationResultProps) {
  // Determine color based on score (out of 10)
  const getScoreColor = () => {
    if (score >= 8) return 'var(--color-success)';
    if (score >= 6) return 'var(--color-warning)';
    return 'var(--color-error)';
  };
  
  const getScoreTextColor = () => {
    if (score >= 8) return 'text-[var(--color-success)]';
    if (score >= 6) return 'text-[var(--color-warning)]';
    return 'text-[var(--color-error)]';
  };

  const scorePercentage = (score / 10) * 100;

  return (
    <div className="w-full mt-4 mb-8 glass-panel p-6 rounded-2xl animate-in fade-in zoom-in-95 duration-500">
      <h3 className="text-xl font-bold mb-6 text-center border-b border-[var(--color-surface-border)] pb-4">
        Feedback & Evaluation
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Score Section */}
        <div className="flex flex-col items-center justify-center p-6 bg-[rgba(0,0,0,0.2)] rounded-xl border border-[var(--color-surface-border)] relative overflow-hidden">
          <span className="text-sm text-[var(--color-text-secondary)] mb-3 uppercase tracking-wide font-semibold">
            Score
          </span>
          <div className={`text-6xl font-extrabold ${getScoreTextColor()} drop-shadow-md mb-4`}>
            {score}<span className="text-2xl text-[var(--color-text-secondary)]">/10</span>
          </div>
          <div className="w-full bg-[rgba(255,255,255,0.1)] rounded-full h-3">
            <div 
              className="h-3 rounded-full transition-all duration-1000 ease-out"
              style={{ 
                width: `${scorePercentage}%`, 
                backgroundColor: getScoreColor(),
                boxShadow: `0 0 10px ${getScoreColor()}`
              }}
            ></div>
          </div>
        </div>

        {/* Strengths Section */}
        <div className="p-4 bg-[rgba(16,185,129,0.05)] rounded-xl border border-[rgba(16,185,129,0.2)] h-full">
          <h4 className="flex items-center gap-2 text-[var(--color-success)] font-semibold mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
            </svg>
            Strengths
          </h4>
          <ul className="space-y-2">
            {strengths.map((str, idx) => (
              <li key={idx} className="text-sm text-[var(--color-text-primary)] flex items-start gap-2">
                <span className="text-[var(--color-success)] mt-0.5 font-bold">•</span> {str}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses Section */}
        <div className="p-4 bg-[rgba(239,68,68,0.05)] rounded-xl border border-[rgba(239,68,68,0.2)] h-full">
          <h4 className="flex items-center gap-2 text-[var(--color-error)] font-semibold mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
            </svg>
            Areas for Improvement
          </h4>
          <ul className="space-y-2">
            {weaknesses.map((wk, idx) => (
              <li key={idx} className="text-sm text-[var(--color-text-primary)] flex items-start gap-2">
                <span className="text-[var(--color-error)] mt-0.5 font-bold">•</span> {wk}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Improved Answer Section */}
      <div className="p-5 bg-[rgba(59,130,246,0.05)] rounded-xl border border-[rgba(59,130,246,0.2)] mt-6">
        <h4 className="flex items-center gap-2 text-[var(--color-primary)] font-semibold mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
            <path d="M5.5 11.5A3.5 3.5 0 109 8h2.062a3.501 3.501 0 008.28-4.562l-1.928 2.571-3.376-2.532 2.05-2.733a3.501 3.501 0 00-4.885 5.564L8.749 9H5.5z" />
            <path d="M4 14.5a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0z" />
          </svg>
          Ideal Answer Example
        </h4>
        <div className="text-[15px] leading-relaxed text-[var(--color-text-primary)] whitespace-pre-wrap pl-4 border-l-2 border-[var(--color-primary)] italic">
          {improvedAnswer}
        </div>
      </div>
    </div>
  );
}
