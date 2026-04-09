import React from 'react';

export default function Navbar() {
  return (
    <header className="w-full glass-panel sticky top-0 z-50 border-b border-[var(--color-surface-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / App Name */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-primary)] to-cyan-400">
              PrepAI
            </span>
          </div>
          
          {/* Optional: Add a simple navigation link or avatar space here */}
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-[var(--color-text-secondary)] text-sm font-medium">Dashboard</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-xs text-white uppercase font-bold shadow-md cursor-pointer hover:shadow-lg transition-transform hover:scale-105">
              u
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
