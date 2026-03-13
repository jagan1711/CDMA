import React from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Button } from '../ui/Button';

export const Sidebar = ({ className }) => {
  const chats = ['Example chat 1', 'Example chat 2', 'Example chat 3', 'Example chat 4', 'Example chat 5'];

  return (
    <motion.aside
      className={clsx(
        'hidden md:flex flex-col w-[260px] bg-surface border-r border-border px-3 py-4',
        className
      )}
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-center gap-2 px-2 mb-4">
        <Button
          size="icon"
          variant="ghost"
          className="rounded-full hover:bg-surface2 transition-colors duration-150"
          aria-label="Open navigation"
        >
          ☰
        </Button>
        <span className="font-semibold tracking-tight text-text">CDMA</span>
      </div>

      <div>
        <Button
          variant="subtle"
          size="md"
          className="w-full flex items-center justify-between gap-2 mb-3 bg-surface2 hover:bg-[#1a2432] transition-colors duration-150 px-3 py-2 rounded-lg"
        >
          <span>New chat</span>
          <span className="text-[10px] text-muted border border-border rounded-full px-2 py-0.5">
            Ctrl + Shift + N
          </span>
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 text-sm">
        <section>
          <div className="px-2 text-[11px] uppercase tracking-wider text-gray-500 mb-2">
            Gems
          </div>
          <div className="space-y-1">
            {['Learning python', 'Chatbot'].map((gem, i) => (
              <Button
                key={gem}
                variant="ghost"
                size="md"
                className="w-full justify-start text-muted hover:bg-[#1a2432] hover:text-text transition-colors duration-150 px-3 py-2 rounded-lg"
              >
                {gem}
              </Button>
            ))}
          </div>
        </section>

        <section>
          <div className="px-2 text-[11px] uppercase tracking-wider text-gray-500 mb-2">
            Chats
          </div>
          <div className="space-y-1">
            {chats.map((chat) => (
              <Button
                key={chat}
                variant="ghost"
                size="md"
                className="w-full justify-start text-muted hover:bg-[#1a2432] hover:text-text transition-colors duration-150 px-3 py-2 rounded-lg truncate"
              >
                {chat}
              </Button>
            ))}
          </div>
        </section>
      </div>

      <NavLink
        to="/settings"
        className="mt-4"
      >
        <Button
          variant="ghost"
          size="md"
          className="w-full justify-start gap-2 text-sm text-muted hover:bg-[#1a2432] hover:text-text transition-colors duration-150 px-3 py-2 rounded-lg"
        >
          <span>⚙</span>
          <span>Settings &amp; help</span>
        </Button>
      </NavLink>
    </motion.aside>
  );
};