import React, { useEffect, useState } from 'react';
import { BarChart, XAxis, YAxis, Tooltip, Bar, ResponsiveContainer } from 'recharts';
import axios from 'axios';

type RoleData = {
  _id: string;
  count: number;
};

const RoleBarChart: React.FC = () => {
  const [data, setData] = useState<RoleData[]>([]);

  useEffect(() => {
    axios.get('/api/analytics/roles').then(res => setData(res.data));
  }, []);

  return (
    <div className="w-full h-64">
      <h2 className="text-lg font-semibold mb-2">Users by Role</h2>
      <ResponsiveContainer>
        <BarChart data={data}>
          {/* <XAxis dataKey="_id" />
          <YAxis /> */}
          <Tooltip />
          <Bar dataKey="count" fill="#38bdf8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RoleBarChart;
