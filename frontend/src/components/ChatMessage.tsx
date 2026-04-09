'use client';

import React from 'react';

export type Role = 'interviewer' | 'candidate';

export type Message = {
  id: string;
  role: Role;
  text: string;
};

type ChatMessageProps = {
  message: Message;
};

export default function ChatMessage({ message }: ChatMessageProps) {
  const isInterviewer = message.role === 'interviewer';

  return (
    <div
      className={`flex w-full mb-6 ${
        isInterviewer ? 'justify-start' : 'justify-end'
      } animate-in fade-in slide-in-from-bottom-2 duration-300`}
    >
      <div
        className={`flex max-w-[85%] md:max-w-[70%] gap-4 ${
          isInterviewer ? 'flex-row' : 'flex-row-reverse'
        }`}
      >
        {/* Avatar */}
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg border border-[var(--color-surface-border)] ${
            isInterviewer
              ? 'bg-gradient-to-br from-indigo-500 to-purple-600'
              : 'bg-gradient-to-br from-emerald-400 to-teal-500'
          }`}
        >
          {isInterviewer ? '🤖' : '👤'}
        </div>

        {/* Message Bubble */}
        <div
          className={`relative p-4 rounded-2xl text-[15px] leading-relaxed shadow-lg glass-panel ${
            isInterviewer
              ? 'rounded-tl-sm border-l-2 border-l-[var(--color-primary)]'
              : 'rounded-tr-sm border-r-2 border-r-[var(--color-success)] bg-[rgba(16,185,129,0.05)]'
          }`}
        >
          <div className="whitespace-pre-wrap">{message.text}</div>
          <span className={`text-xs mt-2 block opacity-50 ${isInterviewer ? 'text-left' : 'text-right'}`}>
            {isInterviewer ? 'AI Interviewer' : 'You'}
          </span>
        </div>
      </div>
    </div>
  );
}
