import React, { createContext, useContext, useState, useCallback } from 'react';
import { v4 as uuid } from 'uuid';

const ChatContext = createContext(undefined);

const createUserMessage = (content) => ({
  id: uuid(),
  role: 'user',
  content,
  createdAt: new Date().toISOString(),
});

const createAssistantMessage = (partial = '') => ({
  id: uuid(),
  role: 'assistant',
  content: partial,
  createdAt: new Date().toISOString(),
  streaming: true,
});

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  const sendMessage = useCallback((text) => {
    if (!text.trim() || isStreaming) return;

    const userMsg = createUserMessage(text.trim());
    const assistantMsg = createAssistantMessage('');

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setIsStreaming(true);

    // Mock streaming: append chunks over time
    const fullReply =
      "This is a mocked streaming response from CDMA. We'll wire it to the real backend with SSE.";
    const words = fullReply.split(' ');
    let index = 0;

    const intervalId = setInterval(() => {
      index += 3;
      const nextContent = words.slice(0, index).join(' ');
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsg.id ? { ...m, content: nextContent } : m
        )
      );
      if (index >= words.length) {
        clearInterval(intervalId);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsg.id ? { ...m, streaming: false } : m
          )
        );
        setIsStreaming(false);
      }
    }, 120);
  }, [isStreaming]);

  const value = {
    messages,
    isStreaming,
    sendMessage,
    clearChat,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChatContext = () => {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChatContext must be used within ChatProvider');
  return ctx;
};
