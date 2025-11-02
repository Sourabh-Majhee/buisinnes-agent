
import React from 'react';
import BotIcon from './icons/BotIcon';

const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex items-start gap-3 animate-pulse">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center mt-1">
        <BotIcon />
      </div>
      <div className="max-w-md rounded-2xl px-4 py-3 bg-gray-700 rounded-bl-none flex items-center space-x-1">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
      </div>
    </div>
  );
};

export default LoadingIndicator;
