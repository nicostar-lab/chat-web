// c:/Users/DG/Desktop/chat-web/src/components/chat/ChatHeader.jsx
import React, { useMemo } from 'react';
import { Phone, Video, MoreVertical, ChevronLeft } from 'lucide-react';
import useChatStore from '../../store/useChatStore';
import useAuthStore from '../../store/useAuthStore';
import useSocketStore from '../../store/useSocketStore';
import Avatar from '../ui/Avatar';

const ChatHeader = () => {
  const { activeConvId, conversations, setActiveConvId } = useChatStore();
  const { user } = useAuthStore();
  const { onlineUsers } = useSocketStore();

  const conversation = useMemo(() => {
    return conversations.find(c => c._id === activeConvId);
  }, [conversations, activeConvId]);

  const otherParticipant = useMemo(() => {
    return conversation?.participants?.find(p => p._id !== user?._id);
  }, [conversation, user]);

  const isOnline = onlineUsers.includes(otherParticipant?._id);

  if (!conversation || !otherParticipant) return null;

  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-gray-950/80 backdrop-blur-md z-10 sticky top-0">
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setActiveConvId(null)}
          className="md:hidden p-2 -ml-2 text-gray-400 hover:text-white rounded-lg"
        >
          <ChevronLeft size={24} />
        </button>
        
        <Avatar name={otherParticipant.username} isOnline={isOnline} />
        
        <div className="flex flex-col">
          <span className="font-semibold text-gray-100">{otherParticipant.username}</span>
          <span className="text-xs text-gray-400">
            {isOnline ? (
              <span className="text-green-500">En ligne</span>
            ) : (
              // If last seen is needed from backend, else just 'Hors ligne'
              <span>Hors ligne</span>
            )}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        
      </div>
    </div>
  );
};

export default ChatHeader;
