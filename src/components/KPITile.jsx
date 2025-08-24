import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const KPITile = ({ title, value, status, statusColor, onClick }) => {
  // Generate dummy chart data
  const chartData = [
    { name: 'Mon', value: Math.floor(Math.random() * 100) + 20 },
    { name: 'Tue', value: Math.floor(Math.random() * 100) + 20 },
    { name: 'Wed', value: Math.floor(Math.random() * 100) + 20 },
    { name: 'Thu', value: Math.floor(Math.random() * 100) + 20 },
    { name: 'Fri', value: Math.floor(Math.random() * 100) + 20 },
    { name: 'Sat', value: Math.floor(Math.random() * 100) + 20 },
    { name: 'Sun', value: Math.floor(Math.random() * 100) + 20 }
  ];

  return (
    <div className="kpi-tile" onClick={onClick}>
      <div className="kpi-header">
        <h3>{title}</h3>
      </div>
      <div className="kpi-content">
        <div className="kpi-value">
          <span className="value">{value}</span>
          <span className="status" style={{ color: statusColor }}>
            {status}
          </span>
        </div>
        <div className="kpi-chart">
          <ResponsiveContainer width="100%" height={80}>
            <BarChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Bar dataKey="value" fill={statusColor} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default KPITile;
