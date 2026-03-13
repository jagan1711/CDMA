import React from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const variants = {
  solid: 'bg-accent text-white hover:bg-accent/90',
  outline: 'border border-border text-text hover:bg-surface2',
  ghost: 'text-muted hover:bg-surface2 hover:text-text',
  subtle: 'bg-surface2 text-text hover:bg-surface2/90',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
  icon: 'w-9 h-9 text-base',
};

export const Button = ({
  children,
  variant = 'solid',
  size = 'md',
  className,
  disabled = false,
  ...props
}) => {
  return (
    <motion.button
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.96, y: 0 }}
      transition={{ duration: 0.15 }}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-teal-500',
        variants[variant],
        sizes[size],
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
};