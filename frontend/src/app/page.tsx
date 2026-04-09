'use client';

import React, { useState, useRef, useEffect } from 'react';
import TopicSelection from '../components/TopicSelection';
import ChatMessage, { Message, Role } from '../components/ChatMessage';
import InputArea from '../components/InputArea';
import EvaluationResult from '../components/EvaluationResult';
import LoadingState from '../components/LoadingState';
import { getQuestion, evaluateAnswer } from '../lib/api';

export default function Home() {
  const [topic, setTopic] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  // Use React state that accommodates the returned Evaluation type
  const [evaluation, setEvaluation] = useState<{
    score: number;
    strengths: string[];
    weaknesses: string[];
    improvedAnswer: string;
  } | null>(null);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [isFetchingQuestion, setIsFetchingQuestion] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<string>('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, evaluation, isProcessing, isFetchingQuestion]);

  const handleSelectTopic = async (selectedTopic: string) => {
    setTopic(selectedTopic);
    setIsFetchingQuestion(true);
    
    try {
      const questionText = await getQuestion(selectedTopic);
      setCurrentQuestion(questionText);
      setMessages([
        {
          id: Date.now().toString(),
          role: 'interviewer',
          text: questionText,
        }
      ]);
    } catch (error) {
      console.error("Failed to load question");
    } finally {
      setIsFetchingQuestion(false);
    }
  };

  const handleSubmitAnswer = async (answerText: string) => {
    // Add User's Answer
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'candidate',
      text: answerText,
    };
    
    setMessages((prev) => [...prev, userMsg]);
    setIsProcessing(true);

    try {
      const result = await evaluateAnswer(currentQuestion, answerText);
      setEvaluation(result);
    } catch (error) {
      console.error("Evaluation failed");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setTopic(null);
    setMessages([]);
    setEvaluation(null);
    setCurrentQuestion('');
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {!topic ? (
        <TopicSelection onSelectTopic={handleSelectTopic} />
      ) : (
        <div className="w-full max-w-4xl flex flex-col h-[85vh] glass-panel rounded-3xl overflow-hidden border border-[var(--color-surface-border)] shadow-2xl relative animate-in fade-in zoom-in-95 duration-500">
          
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b border-[var(--color-surface-border)] bg-[rgba(0,0,0,0.2)]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-cyan-500 flex items-center justify-center text-xl shadow-lg">
                🤖
              </div>
              <div>
                <h2 className="font-bold text-lg">AI Interviewer</h2>
                <p className="text-xs text-[var(--color-success)] flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse"></span>
                  Online ({topic})
                </p>
              </div>
            </div>
            
            <button
              onClick={handleReset}
              className="px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:text-white bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] rounded-lg transition-colors border border-[rgba(255,255,255,0.1)]"
            >
              End Session
            </button>
          </div>

          {/* Chat Container */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth"
          >
            {isFetchingQuestion && messages.length === 0 && (
               <LoadingState />
            )}

            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}

            {isProcessing && (
              <LoadingState />
            )}

            {evaluation && (
              <EvaluationResult {...evaluation} />
            )}
          </div>

          {/* Input Area */}
          <div className="mt-auto">
            <InputArea 
              onSubmit={handleSubmitAnswer} 
              disabled={isProcessing || isFetchingQuestion || evaluation !== null} 
            />
          </div>
          
        </div>
      )}
    </div>
  );
}
