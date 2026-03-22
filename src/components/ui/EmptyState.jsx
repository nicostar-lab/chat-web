// c:/Users/DG/Desktop/chat-web/src/components/ui/EmptyState.jsx
import React from 'react';
import { MessageCircle } from 'lucide-react';

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-gray-950 text-gray-400">
      <div className="w-24 h-24 mb-6 rounded-full bg-gray-900 flex items-center justify-center">
        <MessageCircle size={48} className="text-gray-600" />
      </div>
      <h2 className="text-xl font-semibold text-gray-300 mb-2">Welcome to WebChat App</h2>
      <p className="text-sm text-center max-w-sm">
        Select a conversation from the sidebar or search for a user to start messaging.
      </p>
    </div>
  );
};

export default EmptyState;
