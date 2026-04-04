import React from 'react';
import SummaryCards from './SummaryCards';
import ExpenseChart from './ExpenseChart';
import CategoryPieChart from './CategoryPieChart';

const DashboardView = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-textMain">Dashboard Overview</h1>
        <p className="text-sm text-textMuted mt-1">Here is the summary of your financial activity.</p>
      </div>
      
      <SummaryCards />
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
          <ExpenseChart />
        </div>
        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
          <CategoryPieChart />
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
