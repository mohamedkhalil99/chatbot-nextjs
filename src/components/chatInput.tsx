'use client';
import { useState } from 'react';
import { FaArrowUp } from 'react-icons/fa'; 

interface ChatInputProps {
  onSend: (msg: string) => void;
  isLoading?: boolean;
  isInitial: boolean; 
}

export default function ChatInput({ onSend, isLoading, isInitial }: ChatInputProps) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const trimmedMessage = message.trim();
      if (trimmedMessage && !isLoading) {
          onSend(trimmedMessage);
          setMessage('');
      }
  };

  return (
    <form onSubmit={handleSubmit} className={`chat-input ${!isInitial ? 'active' : ''}`}>
      <input type="text" value={message} onChange={(e) => setMessage(e.target.value)}
        placeholder="أسالني أي شيء..." disabled={isLoading} dir="rtl"/>
        
      <button type="submit" className="send-btn" disabled={!message.trim() || isLoading}>
        {isLoading ? 
        (<span className="typing-dots">
          <span>.</span>
          <span>.</span>
          <span>.</span>
          </span>
        ) : (
          <FaArrowUp />
        )}
      </button>
    </form>
  );
}