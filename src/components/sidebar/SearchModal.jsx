// c:/Users/DG/Desktop/chat-web/src/components/sidebar/SearchModal.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Search, X, UserPlus } from 'lucide-react';
import * as userApi from '../../api/user.api';
import * as conversationApi from '../../api/conversation.api';
import useAuthStore from '../../store/useAuthStore';
import useChatStore from '../../store/useChatStore';
import Avatar from '../ui/Avatar';

const SearchModal = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  
  const { user: currentUser } = useAuthStore();
  const { addConversation, setActiveConvId } = useChatStore();
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus input on mount
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    const searchUsers = async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }

      setIsLoading(true);
      try {
        const users = await userApi.searchUsers(query);
        // Exclude current user
        setResults(users.filter(u => u._id !== currentUser?._id));
      } catch (error) {
        console.error('Search error', error);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceFn = setTimeout(() => {
      searchUsers();
    }, 400);

    return () => clearTimeout(debounceFn);
  }, [query, currentUser]);

  const handleSelectUser = async (userId) => {
    if (isCreating) return;
    setIsCreating(true);
    try {
      const conv = await conversationApi.createConversation(userId);
      addConversation(conv);
      setActiveConvId(conv._id);
      onClose();
    } catch (error) {
      console.error('Failed to create/get conversation', error);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-md overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Search */}
        <div className="p-4 border-b border-gray-800 flex items-center gap-3 relative">
          <Search size={20} className="text-gray-400 absolute left-7" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search users by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-gray-950 border border-gray-800 text-gray-200 text-sm rounded-xl py-3 pl-10 pr-10 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-shadow"
          />
          <button 
            onClick={onClose}
            className="absolute right-7 p-1 text-gray-400 hover:text-white rounded-full transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {isLoading && (
            <div className="flex justify-center p-8 text-gray-500">
              <span className="loading loading-spinner loading-md"></span>
            </div>
          )}

          {!isLoading && query.trim() && results.length === 0 && (
            <div className="text-center p-8 text-gray-500 text-sm">
              No users found matching "{query}"
            </div>
          )}

          {!isLoading && results.map((user) => (
            <button
              key={user._id}
              onClick={() => handleSelectUser(user._id)}
              disabled={isCreating}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800 transition-colors text-left disabled:opacity-50"
            >
              <Avatar name={user.username} />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-200">{user.username}</p>
              </div>
              <UserPlus size={18} className="text-gray-500" />
            </button>
          ))}

          {!query.trim() && (
            <div className="text-center p-8 text-gray-500 text-sm">
              Type a name to start searching
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
