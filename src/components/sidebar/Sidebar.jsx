// c:/Users/DG/Desktop/chat-web/src/components/sidebar/Sidebar.jsx
import React, { useState } from 'react';
import { MessageCircle, UserPlus, LogOut } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import ConvList from './ConvList';
import SearchModal from './SearchModal';
import Avatar from '../ui/Avatar';

const Sidebar = () => {
  const { user, logout } = useAuthStore();
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex flex-col h-full bg-gray-950 border-r border-gray-800">
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-gray-800">
        <div className="flex items-center gap-2 text-indigo-500">
          <MessageCircle size={24} className="fill-indigo-500/20" />
          <h1 className="text-xl font-bold text-white">MyChat</h1>
        </div>
        <button
          onClick={() => setIsSearchModalOpen(true)}
          className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          title="New Conversation"
        >
          <UserPlus size={20} />
        </button>
      </div>

      {/* Search Input */}
      <div className="p-4 border-b border-gray-800">
        <div className="relative">
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 text-gray-200 text-sm rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder-gray-500"
          />
        </div>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto">
        <ConvList searchQuery={searchQuery} />
      </div>

      {/* Footer / User Profile */}
      <div className="p-4 border-t border-gray-800 flex items-center justify-between bg-gray-950">
        <div className="flex items-center gap-3 overflow-hidden">
          <Avatar name={user?.username} isOnline={true} size="md" />
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-medium text-gray-200 truncate">{user?.username}</span>
            <span className="text-xs text-gray-500 truncate">{user?.email}</span>
          </div>
        </div>
        <button
          onClick={logout}
          className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-800 rounded-lg transition-colors shrink-0"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>

      {/* Modals */}
      {isSearchModalOpen && (
        <SearchModal onClose={() => setIsSearchModalOpen(false)} />
      )}
    </div>
  );
};

export default Sidebar;
