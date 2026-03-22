// c:/Users/DG/Desktop/chat-web/src/components/ui/Avatar.jsx
import React, { useMemo } from 'react';

const Avatar = ({ name, url, isOnline, size = 'md' }) => {
  const initials = useMemo(() => {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }, [name]);

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-xl',
  };

  return (
    <div className={`relative inline-flex items-center justify-center rounded-full bg-gray-700 text-gray-200 font-semibold shrink-0 ${sizeClasses[size]}`}>
      {url ? (
        <img src={url} alt={name || 'Avatar'} className="w-full h-full object-cover rounded-full" />
      ) : (
        <span>{initials}</span>
      )}
      
      {isOnline !== undefined && (
        <span 
          className={`absolute bottom-0 right-0 block rounded-full ring-2 ring-gray-950 ${isOnline ? 'bg-green-500' : 'bg-gray-500'} ${size === 'sm' ? 'w-2 h-2' : size === 'xl' ? 'w-4 h-4' : 'w-2.5 h-2.5'}`}
        />
      )}
    </div>
  );
};

export default Avatar;
