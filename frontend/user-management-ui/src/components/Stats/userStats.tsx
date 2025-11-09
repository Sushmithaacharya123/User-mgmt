import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserStats: React.FC = () => {
  const [stats, setStats] = useState({ totalUsers: 0, avgAge: 0 });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get('/api/analytics/stats')
      .then(res => setStats(res.data))
      .catch(err => {
        console.error('Failed to fetch stats', err);
        setError('Could not load stats');
      });
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4 mb-4">
      <div className="p-4 bg-white rounded shadow">
        <h3 className="text-sm text-gray-500">Total Users</h3>
        <p className="text-xl font-bold">{stats.totalUsers}</p>
      </div>
      <div className="p-4 bg-white rounded shadow">
        <h3 className="text-sm text-gray-500">Average Age</h3>
        <p className="text-xl font-bold">{stats.avgAge}</p>
      </div>
      {error && (
        <div className="col-span-2 text-red-600 text-sm">{error}</div>
      )}
    </div>
  );
};

export default UserStats;
