import React from 'react';

export const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-2 px-4 py-3 text-muted">
      <div className="flex gap-1">
        <div className="w-2 h-2 bg-accent rounded-full animate-bounce delay-1" />
        <div className="w-2 h-2 bg-accent rounded-full animate-bounce delay-2" />
        <div className="w-2 h-2 bg-accent rounded-full animate-bounce delay-3" />
      </div>
      <span className="text-sm">CDMA is thinking...</span>
    </div>
  );
};