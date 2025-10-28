'use client';
import { useRef, useState, useEffect } from "react";
import ChatInput from "./chatInput";
import Message from "./message";

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

export default function ChatBox() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => scrollToBottom(), [messages, isLoading]);

  const sendMessage = async (text: string) => {
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise(res => setTimeout(res, 800)); // simulate delay
      const fakeResponse = `"${text} :رد تلقائي" 👋`;
      setMessages(prev => [...prev, { sender: 'bot', text: fakeResponse}]);
    } 
    catch (err) {
      console.error(err);
      setError('حدث خطأ أثناء الحصول على الرد.');
    } 
    finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-box">
      <div className="messages">
        {messages.map((m, i) => (
          <Message key={i} sender={m.sender} text={m.text} />
        ))}

        {isLoading && <div className="message bot loading"><p>...</p></div>}
        {error && <div className="error"><p>🚨 {error}</p></div>}
        <div ref={messagesEndRef} />
      </div>

      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
}