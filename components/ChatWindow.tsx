
import React, { useRef, useEffect } from 'react';
import type { Message } from '../types';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';

interface ChatWindowProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  error: string | null;
}

const LoadingIndicator: React.FC = () => (
  <div className="flex items-center space-x-2 ml-4">
    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
  </div>
);

export const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  onSendMessage,
  isLoading,
  error
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="w-full max-w-2xl h-[80vh] max-h-[700px] flex flex-col bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-blue-500/20 overflow-hidden">
      <header className="p-4 border-b border-blue-500/20 text-center">
        <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          AniBalloons CX Bot
        </h1>
        <p className="text-xs text-gray-400">Your Empathetic Gaming Support Agent</p>
      </header>
      
      <main className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isLoading && <LoadingIndicator />}
        <div ref={messagesEndRef} />
      </main>
      
      {error && <div className="p-2 mx-4 mb-2 text-center text-red-400 bg-red-900/50 rounded-lg text-sm">{error}</div>}

      <footer className="p-4 border-t border-blue-500/20">
        <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
      </footer>
    </div>
  );
};
