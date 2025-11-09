import React from 'react';
import RoleBarChart from '../components/Charts/RoleBarChart';
import UserStats from '../components/Stats/userStats';

const Dashboard: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>
      <UserStats />
      <RoleBarChart />
    </div>
  );
};

export default Dashboard;
