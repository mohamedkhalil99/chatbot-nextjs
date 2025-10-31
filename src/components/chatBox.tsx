'use client';
import { useRef, useState, useEffect } from "react";
import ChatInput from "./chatInput";
import Message from "./message";

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

const fetchBotResponse = async (userMessage: string): Promise<string> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return `شكرًا على رسالتك: "${userMessage}" هذا الرد مُصمَّم للتجربة فقط`;
};

export default function ChatBox() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    });
  };

  useEffect(() => {
    if (messages.length > 0) scrollToBottom();
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (isLoading) return;
    if (!hasStarted) setHasStarted(true);
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setIsLoading(true);
    setError(null);

    try {
      const botResponse = await fetchBotResponse(text);
      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    } catch (err) {
      console.error(err);
      setError('حدث خطأ أثناء الحصول على الرد.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-box">
      <h2 className={`main-prompt ${hasStarted ? 'hidden' : ''}`}>
        بماذا يمكنني المساعدة؟
      </h2>

      <div className="messages">
        {messages.map((m, i) => (
          <Message key={`msg-${i}`} sender={m.sender} text={m.text} />
        ))}

        {isLoading && (
          <div className="message bot loading">
            <span className="typing-dots"><span>.</span><span>.</span><span>.</span></span>
          </div>
        )}

        {error && <div className="error"><p>🚨 {error}</p></div>}

        <div className={`initial-spacer ${hasStarted ? 'hidden' : ''}`} />
        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={sendMessage} isLoading={isLoading} isInitial={!hasStarted} />
    </div>
  );
}