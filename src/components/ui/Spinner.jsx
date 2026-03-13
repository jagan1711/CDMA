import React from 'react';
import clsx from 'clsx';

export const Spinner = ({ size = 'md', className }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div
      className={clsx(
        'animate-spin rounded-full border-2 border-muted border-t-accent',
        sizes[size],
        className
      )}
    />
  );
};