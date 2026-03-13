import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { useChat } from '../../hooks/useChat';

export const Composer = () => {
  const { sendMessage, isStreaming } = useChat();
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim() || isStreaming) return;
    sendMessage(value);
    setValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }}>
      <form
        onSubmit={handleSubmit}
        className="ai-composer h-16 w-full max-w-[760px] mx-auto rounded-[28px] flex items-center gap-2 px-3 md:px-4 border border-[#243246] ring-1 ring-white/5 shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
      >
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="flex-shrink-0 rounded-full text-muted hover:text-text"
          aria-label="Add"
        >
          +
        </Button>

        <input
          type="text"
          placeholder="Ask CDMA"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isStreaming}
          className="flex-1 bg-transparent text-[15px] text-gray-200 placeholder:text-gray-400 outline-none focus:outline-none focus:ring-0 focus:border-transparent px-[20px]"
        />

        <div className="hidden md:flex items-center gap-1 flex-shrink-0 pr-1">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="rounded-full text-muted hover:text-text px-3"
          >
            Tools
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="rounded-full text-muted hover:text-text px-3"
          >
            Thinking ▾
          </Button>
        </div>

        <motion.button
          type="submit"
          disabled={isStreaming || !value.trim()}
          aria-label="Send message"
          whileHover={isStreaming || !value.trim() ? undefined : { y: -2 }}
          whileTap={isStreaming || !value.trim() ? undefined : { scale: 0.96, y: 0 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="flex-shrink-0 h-10 w-10 rounded-full bg-teal-500 hover:bg-teal-400 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-teal-500/40 transition-colors duration-150"
        >
          →
        </motion.button>
      </form>
    </motion.div>
  );
};
