// c:/Users/DG/Desktop/chat-web/src/components/chat/ChatWindow.jsx
import React from 'react';
import useChatStore from '../../store/useChatStore';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import EmptyState from '../ui/EmptyState';
import useMessages from '../../hooks/useMessages'; // init the hook to join room and fetch msgs

const ChatWindowInner = ({ activeConvId }) => {
  const { scrollContainerRef, messagesEndRef, loadMore } = useMessages();

  return (
    <div className="flex flex-col h-full bg-gray-950">
      <ChatHeader />
      <MessageList 
        scrollContainerRef={scrollContainerRef}
        messagesEndRef={messagesEndRef}
        onLoadMore={loadMore}
      />
      <MessageInput />
    </div>
  );
};

const ChatWindow = () => {
  const { activeConvId } = useChatStore();

  if (!activeConvId) {
    return <EmptyState />;
  }

  // Key by activeConvId to remount and trigger useMessages fetch again
  return <ChatWindowInner key={activeConvId} activeConvId={activeConvId} />;
};

export default ChatWindow;
