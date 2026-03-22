// c:/Users/DG/Desktop/chat-web/src/components/chat/MessageInput.jsx
import React, { useState, useRef, useEffect } from 'react';
import { SendHorizontal } from 'lucide-react';
import { socket } from '../../socket/socket';
import useChatStore from '../../store/useChatStore';

const MessageInput = () => {
  const [content, setContent] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef(null);
  const textareaRef = useRef(null);
  const { activeConvId } = useChatStore();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [content]);

  const handleTyping = (e) => {
    setContent(e.target.value);

    if (!isTyping) {
      setIsTyping(true);
      socket.emit('typing_start', { conversationId: activeConvId });
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      socket.emit('typing_stop', { conversationId: activeConvId });
    }, 1500);
  };

  const handleSend = () => {
    if (!content.trim() || !activeConvId) return;

    socket.emit('send_message', {
      conversationId: activeConvId,
      content: content.trim()
    });

    if (isTyping) {
      setIsTyping(false);
      socket.emit('typing_stop', { conversationId: activeConvId });
      clearTimeout(typingTimeoutRef.current);
    }

    setContent('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'; // Reset height
      textareaRef.current.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 bg-gray-950 border-t border-gray-800 shrink-0">
      <div className="flex items-end gap-2 max-w-4xl mx-auto w-full relative">
        <div className="flex-1 bg-gray-900 border border-gray-800 rounded-2xl relative flex items-center shadow-sm focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:border-indigo-500/50 transition-all">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleTyping}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className="w-full bg-transparent text-gray-200 text-sm placeholder-gray-500 px-4 py-3.5 max-h-[120px] outline-none resize-none overflow-y-auto min-h-[50px] scrollbar-thin scrollbar-thumb-gray-700"
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!content.trim()}
            className="absolute right-2 bottom-2 p-1.5 text-indigo-500 hover:text-indigo-400 hover:bg-gray-800 rounded-xl transition-all disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <SendHorizontal size={20} className={content.trim() ? "fill-indigo-500/20" : ""} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageInput;
