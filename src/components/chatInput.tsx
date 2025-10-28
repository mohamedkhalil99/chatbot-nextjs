'use client';
import { useState } from 'react';

interface ChatInputProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || isLoading) return;
    onSend(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="chat-input">
      <button type="submit" disabled={isLoading}>
        {isLoading ? "..." : "إرسال"}
      </button>

      <input
        type="text"
        placeholder={isLoading ? "...جاري التحميل" : "...اكتب رسالتك"}
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isLoading}
      />
    </form>
  );
}