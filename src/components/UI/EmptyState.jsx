import React from 'react';
import { motion } from 'framer-motion';

const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center p-8 text-center sm:p-12"
    >
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-border/50 text-textMuted">
        {Icon ? <Icon size={32} /> : null}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-textMain">{title}</h3>
      <p className="mb-6 max-w-sm text-sm text-textMuted">{description}</p>
      {action && (
        <div>{action}</div>
      )}
    </motion.div>
  );
};

export default EmptyState;
