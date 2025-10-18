
import React from 'react';
import type { Message } from '../types';
import { EmotionLabel } from '../types';
import { EMOTION_STYLES } from '../constants';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === 'user';
  
  const emotionLabel = message.emotion?.label || EmotionLabel.NEUTRAL;
  const emotionStyle = EMOTION_STYLES[emotionLabel];

  const bubbleBaseClasses = 'px-4 py-2 rounded-2xl max-w-sm md:max-w-md lg:max-w-lg transition-all duration-300 border';
  
  const userBubbleClasses = `
    ${bubbleBaseClasses}
    self-end rounded-br-lg
    ${emotionStyle.bubble}
    ${emotionStyle.animation}
  `;

  const assistantBubbleClasses = `
    ${bubbleBaseClasses}
    self-start rounded-bl-lg
    bg-blue-600/80 border-blue-500 text-white
  `;
  
  const textClasses = isUser ? emotionStyle.text : 'text-white';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={isUser ? userBubbleClasses : assistantBubbleClasses}>
         <p className={`text-sm whitespace-pre-wrap ${textClasses}`}>{message.text}</p>
      </div>
    </div>
  );
};
