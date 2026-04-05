import React from 'react';
import SummaryCards from './SummaryCards';
import ExpenseChart from './ExpenseChart';
import CategoryPieChart from './CategoryPieChart';
import HeroBanner from './HeroBanner';
import AIInsightBar from './AIInsightBar';
import QuickActions from './QuickActions';
import RecentActivity from './RecentActivity';

// This is the core analytics hub of the premium SaaS experience.
const DashboardView = ({ setActiveTab, openTxModal }) => {
  return (
    <div className="space-y-6 pb-24">
      {/* AI Smart Insight Bar */}
      <AIInsightBar setActiveTab={setActiveTab} />

      {/* Hero Banner Section */}
      <HeroBanner />

      {/* Primary KPI Row */}
      <SummaryCards />

      {/* Transaction Entry & Quick Navigation */}
      <QuickActions openTxModal={openTxModal} setActiveTab={setActiveTab} />

      {/* Main Analytics Grid: 2/3 Chart, 1/3 Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 glass-card rounded-[32px] p-8 min-h-[420px] flex flex-col relative">
          <ExpenseChart />
        </div>
        <div className="lg:col-span-1 min-h-[420px] flex flex-col relative overflow-hidden">
          <RecentActivity />
        </div>
      </div>

      {/* Bottom Visualization: Category Distribution */}
      <div className="glass-card rounded-[32px] p-8 min-h-[380px] flex flex-col relative overflow-hidden">
        <CategoryPieChart />
      </div>
    </div>
  );
};

export default DashboardView;
