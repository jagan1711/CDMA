import React from 'react';

export const Skeleton = ({ className = '', ...props }) => {
  return (
    <div
      className={`animate-pulse bg-[#162131] rounded ${className}`}
      {...props}
    />
  );
};