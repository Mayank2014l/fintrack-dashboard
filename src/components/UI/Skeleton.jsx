import React from 'react';

const Skeleton = ({ className = "" }) => {
  return (
    <div className={`animate-pulse rounded-md bg-border/50 ${className}`} />
  );
};

export default Skeleton;
