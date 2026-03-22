// c:/Users/DG/Desktop/chat-web/src/components/ui/Badge.jsx
import React from 'react';

const Badge = ({ count }) => {
  if (!count || count <= 0) return null;
  
  const displayCount = count > 99 ? '99+' : count;
  
  return (
    <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-indigo-600 rounded-full">
      {displayCount}
    </span>
  );
};

export default Badge;
