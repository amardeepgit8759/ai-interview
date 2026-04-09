'use client';

import React from 'react';

type TopicSelectionProps = {
  onSelectTopic: (topic: string) => void;
};

export default function TopicSelection({ onSelectTopic }: TopicSelectionProps) {
  const topics = [
    { id: 'DSA', name: 'Data Structures & Algorithms', icon: '💻', desc: 'Master coding patterns' },
    { id: 'HR', name: 'Human Resources (HR)', icon: '🤝', desc: 'Behavioral & leadership' },
    { id: 'DBMS', name: 'Database Management Systems', icon: '🗄️', desc: 'SQL & NoSQL concepts' },
    { id: 'OS', name: 'Operating Systems', icon: '⚙️', desc: 'Threads, memory, and sync' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center p-8 min-h-[80vh] animate-in fade-in zoom-in duration-500">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-primary)] to-cyan-400">
          AI Interviewer
        </h1>
        <p className="text-xl text-[var(--color-text-secondary)]">
          Select a topic to begin your mock interview
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {topics.map((topic) => (
          <button
            key={topic.id}
            onClick={() => onSelectTopic(topic.id)}
            className="group relative flex flex-col items-start p-6 rounded-2xl glass-panel hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300 text-left overflow-hidden border border-[var(--color-surface-border)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-glow)] to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            <span className="text-4xl mb-4">{topic.icon}</span>
            <h3 className="text-2xl font-bold mb-2 text-white">{topic.name}</h3>
            <p className="text-[var(--color-text-secondary)]">{topic.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
