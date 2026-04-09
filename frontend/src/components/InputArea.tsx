'use client';

import React, { useState, useRef, useEffect } from 'react';

type InputAreaProps = {
  onSubmit: (answer: string) => void;
  disabled: boolean;
};

export default function InputArea({ onSubmit, disabled }: InputAreaProps) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleResize = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  };

  useEffect(() => {
    handleResize();
  }, [text]);

  const handleSubmit = () => {
    if (text.trim() && !disabled) {
      onSubmit(text);
      setText('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full p-4 glass-panel border-t border-[var(--color-surface-border)] relative rounded-t-2xl md:rounded-2xl">
      <div className="flex items-end gap-3 max-w-4xl mx-auto">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your answer here..."
          disabled={disabled}
          className="flex-1 max-h-[150px] min-h-[50px] bg-[rgba(0,0,0,0.2)] border border-[var(--color-surface-border)] rounded-xl px-4 py-3 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent resize-none transition-all duration-200 disabled:opacity-50"
          rows={1}
        />
        <button
          onClick={handleSubmit}
          disabled={disabled || !text.trim()}
          className="flex-shrink-0 h-[50px] w-[50px] rounded-xl bg-gradient-to-tr from-[var(--color-primary)] to-cyan-500 flex items-center justify-center text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] disabled:opacity-50 disabled:hover:shadow-none transition-all duration-300"
          title="Submit answer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6 -mr-1" // Offset slightly to look centered
          >
            <path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" />
          </svg>
        </button>
      </div>
      <div className="text-center mt-2 text-xs text-[var(--color-text-secondary)]">
        Press <kb className="bg-[rgba(255,255,255,0.1)] px-1 rounded">Enter</kb> to send, <kb className="bg-[rgba(255,255,255,0.1)] px-1 rounded">Shift + Enter</kb> for new line
      </div>
    </div>
  );
}
