
import React, { useRef, useEffect } from 'react';
import type { Message, AppState } from '../types';
import { ThesisPlanDisplay } from './ThesisPlanDisplay';

interface ChatWindowProps {
  messages: Message[];
  appState: AppState;
  onDownloadDocx: () => void;
}

const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
  const isModel = message.role === 'model';
  const bubbleClasses = isModel
    ? 'bg-white text-gray-800 self-start rounded-r-lg rounded-bl-lg'
    : 'bg-indigo-600 text-white self-end rounded-l-lg rounded-br-lg';
  const avatarClasses = isModel ? 'bg-indigo-600' : 'bg-gray-400';
  const containerClasses = isModel ? 'flex-row' : 'flex-row-reverse';

  return (
    <div className={`flex items-start gap-3 my-2 ${containerClasses}`}>
       <div className={`flex-shrink-0 h-8 w-8 rounded-full ${avatarClasses} flex items-center justify-center text-white font-bold`}>
        {isModel ? 'AI' : 'Tú'}
      </div>
      <div className={`max-w-xl px-4 py-3 shadow-md ${bubbleClasses}`}>
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};


export const ChatWindow: React.FC<ChatWindowProps> = ({ messages, appState, onDownloadDocx }) => {
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <main className="flex-1 overflow-y-auto p-6 bg-gray-100">
      <div className="max-w-4xl mx-auto">
        {messages.map((msg, index) => (
          <div key={index}>
             <MessageBubble message={msg} />
             {msg.plan && appState === 'PLAN_READY' && (
                <ThesisPlanDisplay plan={msg.plan} onDownloadDocx={onDownloadDocx} />
             )}
          </div>
        ))}
        {appState === 'GENERATING_PLAN' && (
             <div className="flex items-start gap-3 my-2 flex-row">
                 <div className="flex-shrink-0 h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">AI</div>
                 <div className="max-w-xl px-4 py-3 shadow-md bg-white text-gray-800 self-start rounded-r-lg rounded-bl-lg flex items-center space-x-2">
                     <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                     <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                     <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                 </div>
             </div>
        )}
        <div ref={chatEndRef} />
      </div>
    </main>
  );
};
