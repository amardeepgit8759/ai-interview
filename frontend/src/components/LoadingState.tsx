import React from 'react';

export default function LoadingState() {
  return (
    <div className="flex w-full mb-6 justify-start animate-in fade-in duration-300">
      <div className="flex max-w-[85%] md:max-w-[70%] gap-4 flex-row items-center">
        {/* Avatar */}
        <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg border border-[var(--color-surface-border)] bg-gradient-to-br from-indigo-500 to-purple-600">
          🤖
        </div>

        {/* Loading Bubble */}
        <div className="relative p-4 rounded-xl text-[15px] leading-relaxed shadow-lg glass-panel rounded-tl-sm border-l-2 border-l-[var(--color-primary)] flex flex-col justify-center min-h-[44px]">
          <div className="flex items-center gap-1.5 h-full">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-bounce" style={{ animationDelay: '0ms' }}></span>
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-bounce" style={{ animationDelay: '150ms' }}></span>
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-bounce" style={{ animationDelay: '300ms' }}></span>
          </div>
          <span className="text-xs mt-2 block opacity-50 text-left">
            AI is typing...
          </span>
        </div>
      </div>
    </div>
  );
}
