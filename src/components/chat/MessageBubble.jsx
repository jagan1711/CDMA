import React from 'react';
import clsx from 'clsx';

export const MessageBubble = ({ role, content, streaming }) => {
  const isUser = role === 'user';

  return (
    <div
      className={clsx(
        'w-full flex mb-4',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      <div
        className={clsx(
          'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-[0_10px_30px_rgba(0,0,0,0.20)]',
          isUser
            ? 'bg-accent text-white rounded-br-sm'
            : 'bg-surface text-text border border-border rounded-bl-sm'
        )}
      >
        <div className="whitespace-pre-wrap">
          {content}
          {streaming && <span className="blink-cursor">▍</span>}
        </div>
        {streaming && (
          <span className="inline-flex items-center gap-1 ml-1 align-middle">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" style={{ animationDelay: '300ms' }} />
          </span>
        )}
      </div>
    </div>
  );
};
