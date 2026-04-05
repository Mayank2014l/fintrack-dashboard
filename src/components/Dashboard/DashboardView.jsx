import React from 'react';
import SummaryCards from './SummaryCards';
import ExpenseChart from './ExpenseChart';
import CategoryPieChart from './CategoryPieChart';
import RecentActivity from './RecentActivity';
import HeroBanner from './HeroBanner';
import AIInsightBar from './AIInsightBar';

const DashboardView = ({ setActiveTab }) => {
  return (
    <div className="space-y-5">
      {/* AI Smart Insight Bar */}
      <AIInsightBar setActiveTab={setActiveTab} />

      {/* Hero Banner */}
      <HeroBanner />

      {/* ── Bento Grid Row 1: Summary Cards ── */}
      <SummaryCards />

      {/* ── Bento Grid Row 2: Chart (wide) + Recent Activity ── */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <ExpenseChart />
        </div>
        <div className="lg:col-span-1">
          <RecentActivity />
        </div>
      </div>

      {/* ── Bento Grid Row 3: Pie chart ── */}
      <div className="glass-card rounded-2xl p-6">
        <CategoryPieChart />
      </div>
    </div>
  );
};

export default DashboardView;
