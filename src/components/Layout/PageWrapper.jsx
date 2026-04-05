import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PageWrapper = ({ children, trackKey }) => {
  return (
    <main className="relative z-10 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 transition-colors duration-200 pb-28">
      <div className="mx-auto max-w-7xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={trackKey}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
};

export default PageWrapper;
