// c:/Users/DG/Desktop/chat-web/src/components/chat/MessageBubble.jsx
import React from "react";
import { formatMessageDate } from "../../utils/date.utils";
import { Check, CheckCheck } from "lucide-react";

const MessageBubble = ({ message, isOwn, isConsecutive, currentUserId }) => {
  // Check if message is read by someone other than the sender
  // In a 1v1 chat, if readBy has more than 1 user (or someone not the currentUserId), it's read by the other
  const _isRead = message.readBy?.some((id) => id !== currentUserId);

  // Grouped styling
  const roundedClass = isOwn
    ? `rounded-2xl rounded-tr-md ${isConsecutive ? "mt-1 rounded-tr-2xl" : "mt-3"}`
    : `rounded-2xl rounded-tl-md ${isConsecutive ? "mt-1 rounded-tl-2xl" : "mt-3"}`;

  return (
    <div
      className={`flex w-full ${isOwn ? "justify-end" : "justify-start"} group`}
    >
      <div
        className={`max-w-[75%] md:max-w-[65%] flex flex-col relative ${isOwn ? "items-end" : "items-start"}`}
      >
        <div
          className={`px-4 py-2.5 text-sm shadow-sm ${roundedClass} ${
            isOwn ? "bg-emerald-600 text-white" : "bg-slate-700 text-white"
          }`}
        >
          <div className="whitespace-pre-wrap wrap-break-word">
            {message.content}
          </div>
        </div>

        <div
          className={`flex items-center gap-1 mt-1 px-1 text-[10px] text-gray-500 opacity-60 group-hover:opacity-100 transition-opacity`}
        >
          <span>{formatMessageDate(message.createdAt)}</span>
          {isOwn && (
            <span className={_isRead ? "text-blue-400" : "text-gray-500"}>
              {_isRead ? <CheckCheck size={14} /> : <Check size={14} />}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
