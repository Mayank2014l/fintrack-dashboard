import React from 'react';

const PageWrapper = ({ children }) => {
  return (
    <main className="flex-1 overflow-y-auto bg-background p-4 sm:p-6 lg:p-8 transition-colors duration-200">
      <div className="mx-auto max-w-7xl animate-in fade-in duration-500">
        {children}
      </div>
    </main>
  );
};

export default PageWrapper;
