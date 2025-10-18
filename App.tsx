
import React, { useState, useCallback, useEffect } from 'react';
import { ChatWindow } from './components/ChatWindow';
import type { Message, Emotion } from './types';
import { EmotionLabel } from './types';
import { detectEmotion, getBotResponse } from './services/geminiService';
import { FAQS } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial-message',
      sender: 'assistant',
      text: "Hello! I'm AniBalloons CX Bot, your friendly support agent. How can I help you today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSendMessage = useCallback(async (text: string) => {
    setIsLoading(true);
    setError(null);

    const userMessageId = `user-${Date.now()}`;
    const newUserMessage: Message = {
      id: userMessageId,
      sender: 'user',
      text,
      emotion: { label: EmotionLabel.NEUTRAL, confidence: 1.0 },
    };

    setMessages((prev) => [...prev, newUserMessage]);

    try {
      // Step 1: Detect emotion and update the user's message bubble
      const emotion = await detectEmotion(text);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === userMessageId ? { ...msg, emotion } : msg
        )
      );

      // Step 2: Get the bot's empathetic response
      const conversationHistory = [...messages, newUserMessage];
      const botResponseText = await getBotResponse(
        text,
        emotion,
        conversationHistory,
        FAQS
      );

      const botMessage: Message = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: botResponseText,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error('Error processing message:', err);
      const errorMessage = 'Sorry, I encountered an error. Please try again.';
      setError(errorMessage);
       const errorBotMessage: Message = {
        id: `assistant-error-${Date.now()}`,
        sender: 'assistant',
        text: errorMessage,
      };
      setMessages((prev) => [...prev, errorBotMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-blue-900/50 p-4">
      <ChatWindow
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
};

export default App;
