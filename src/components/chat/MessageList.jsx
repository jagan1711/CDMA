import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChat } from '../../hooks/useChat';
import { MessageBubble } from './MessageBubble';
import { Skeleton } from '../ui/Skeleton';

export const MessageList = () => {
  const { messages, isStreaming } = useChat();
  const endRef = useRef(null);

  useEffect(() => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (!messages.length) {
    return null;
  }

  return (
    <div className="w-full px-6 py-6 pb-28">
      <AnimatePresence>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {messages.map((m) => (
            <motion.div key={m.id} variants={itemVariants}>
              <MessageBubble
                role={m.role}
                content={m.content}
                streaming={m.streaming}
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
      {isStreaming && (
        <div className="mt-4 space-y-2 max-w-[70%]">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-4 w-64" />
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
};
