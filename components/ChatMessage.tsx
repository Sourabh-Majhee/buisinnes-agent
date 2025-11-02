
import React from 'react';
import { Message, Sender } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;

  const messageContainerClasses = `flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`;
  const messageBubbleClasses = `max-w-md rounded-2xl px-4 py-3 text-white ${isUser ? 'bg-blue-600 rounded-br-none' : 'bg-gray-700 rounded-bl-none'}`;

  return (
    <div className={messageContainerClasses}>
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center mt-1">
        {isUser ? <UserIcon /> : <BotIcon />}
      </div>
      <div className={messageBubbleClasses} style={{ whiteSpace: 'pre-wrap' }}>
        {message.text}
      </div>
    </div>
  );
};

export default ChatMessage;
