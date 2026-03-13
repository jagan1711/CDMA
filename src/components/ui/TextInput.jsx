import React from 'react';
import clsx from 'clsx';

export const TextInput = ({
  label,
  error,
  className,
  ...props
}) => {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-text">
          {label}
        </label>
      )}
      <input
        className={clsx(
          'w-full px-4 py-2.5 rounded-xl bg-surface2 border text-sm text-text placeholder:text-muted',
          'focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors',
          error ? 'border-red-500' : 'border-border',
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}
    </div>
  );
};