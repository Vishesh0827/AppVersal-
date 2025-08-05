import React from 'react';
import Header from './Header';
import PerformanceBanner from './PerformanceBanner';
import SummaryMetrics from './SummaryMetrics';
import Chart from './Chart';
import DataTable from './DataTable';

const Dashboard = () => {
  return (
    <div className="flex-1 flex flex-col">
      <Header />
      
      <main className="flex-1 p-6">
        <PerformanceBanner />
        <SummaryMetrics />
        <Chart />
        <DataTable />
      </main>
    </div>
  );
};

export default Dashboard;