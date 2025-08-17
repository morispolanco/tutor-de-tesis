
import React from 'react';

interface UserInputProps {
  userInput: string;
  setUserInput: (value: string) => void;
  isAwaitingAIResponse: boolean;
  handleSendMessage: () => void;
}

export const UserInput: React.FC<UserInputProps> = ({ userInput, setUserInput, isAwaitingAIResponse, handleSendMessage }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <footer className="bg-white border-t border-gray-200 p-4">
      <div className="max-w-4xl mx-auto flex items-center space-x-3">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isAwaitingAIResponse ? "Esperando respuesta del tutor..." : "Escribe tu respuesta aquí..."}
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
          disabled={isAwaitingAIResponse}
        />
        <button
          onClick={handleSendMessage}
          disabled={isAwaitingAIResponse || !userInput.trim()}
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-indigo-300 disabled:cursor-not-allowed transition"
        >
          Enviar
        </button>
      </div>
    </footer>
  );
};
