import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Composer } from '../components/chat/Composer';
import { MessageList } from '../components/chat/MessageList';
import { useChat } from '../hooks/useChat';

const Chat = () => {
  const { sendMessage, messages } = useChat();

  const hasMessages = messages.length > 0;

  return (
    <section className="flex flex-col h-full">
      <div className="w-full max-w-[760px] mx-auto flex-1 flex flex-col px-4 sm:px-6 lg:px-8">
        {!hasMessages ? (
          <div className="flex items-center justify-center flex-1">
            <div className="relative w-full">
              <div className="ai-bg-glow" />
              <div className="relative z-10 mx-auto w-full max-w-[760px] text-center">
                <div className="text-sm text-gray-400 tracking-wide mb-3">
                  Hi, Jagan
                </div>

                <h1 className="mx-auto text-[38px] font-semibold tracking-tight leading-[1.2] mb-6 max-w-[620px]">
                  Where should we start?
                </h1>

                <div className="mb-4">
                  <Composer />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative flex flex-col flex-1">
            <div className="ai-bg-glow" />
            <div className="relative z-10 flex flex-col flex-1">
              <div className="flex-1 overflow-y-auto">
                <MessageList />
              </div>
              <div className="border-t border-[#243246] p-4">
                <Composer />
              </div>
            </div>
          </div>
        )}
        {!hasMessages && <MessageList />}
      </div>
    </section>
  );
};

export default Chat;