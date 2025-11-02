
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, Sender } from './types';
import { sendMessageToWorkflow } from './services/n8nService';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import LoadingIndicator from './components/LoadingIndicator';
import BotIcon from './components/icons/BotIcon';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial-message',
      text: "Hello! I'm your AI Agent. How can I help you automate your tasks today? You can ask me to create calendar events, send emails, and more.",
      sender: Sender.Bot,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = useCallback(async (inputText: string) => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: Sender.User,
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);

    try {
      const botResponseText = await sendMessageToWorkflow(inputText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: Sender.Bot,
      };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    } catch (error) {
      console.error('Failed to get response from workflow', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I ran into an issue trying to connect to the workflow. Please check the console for details.',
        sender: Sender.Bot,
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-4 bg-[#1e1e1e] font-sans" style={{
        backgroundImage: 'radial-gradient(circle, #3a3a3a 1px, rgba(0, 0, 0, 0) 1px)',
        backgroundSize: '28px 28px'
    }}>
      <div className="w-full max-w-2xl h-[95vh] flex flex-col bg-[#2D2D2D] shadow-2xl rounded-2xl border border-gray-700 overflow-hidden">
        <header className="flex items-center p-4 border-b border-gray-700 bg-[#3c3c3c] shadow-md">
            <div className="p-2 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-full">
                <BotIcon />
            </div>
          <div className="ml-4">
            <h1 className="text-xl font-bold text-gray-100">AI Agent</h1>
            <p className="text-sm text-green-400">Online</p>
          </div>
        </header>
        
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isLoading && <LoadingIndicator />}
          <div ref={messagesEndRef} />
        </main>
        
        <footer className="p-4 border-t border-gray-700 bg-[#252525]">
          <ChatInput onSend={handleSendMessage} isLoading={isLoading} />
        </footer>
      </div>
    </div>
  );
};

export default App;
