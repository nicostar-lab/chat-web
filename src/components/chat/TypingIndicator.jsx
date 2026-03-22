// c:/Users/DG/Desktop/chat-web/src/components/chat/TypingIndicator.jsx
import React from 'react';

const TypingIndicator = () => {
  return (
    <div className="flex w-full justify-start mt-3 mb-2 animate-in fade-in slide-in-from-bottom-2">
      <div className="flex items-center bg-gray-800 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm w-fit">
        <div className="flex gap-1 items-center">
          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
