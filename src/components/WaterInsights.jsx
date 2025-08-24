import React from 'react';
import { ArrowLeft, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

const WaterInsights = ({ onBack }) => {
  // Monthly water usage data
  const monthlyData = [
    { month: 'Jan', usage: 8500 },
    { month: 'Feb', usage: 9200 },
    { month: 'Mar', usage: 7800 },
    { month: 'Apr', usage: 8900 },
    { month: 'May', usage: 9500 },
    { month: 'Jun', usage: 10200 },
    { month: 'Jul', usage: 11800 },
    { month: 'Aug', usage: 12000 },
    { month: 'Sep', usage: 10500 },
    { month: 'Oct', usage: 9800 },
    { month: 'Nov', usage: 9200 },
    { month: 'Dec', usage: 8800 }
  ];

  // Department usage data
  const departmentData = [
    { name: 'Production', value: 45, color: '#8884d8' },
    { name: 'Dyeing', value: 30, color: '#82ca9d' },
    { name: 'Finishing', value: 25, color: '#ffc658' }
  ];

  // Hotspot locations data
  const hotspotData = [
    { location: 'Line 1', usage: 85 },
    { location: 'Line 2', usage: 72 },
    { location: 'Line 3', usage: 58 },
    { location: 'Line 4', usage: 78 },
    { location: 'Line 5', usage: 65 },
    { location: 'Line 6', usage: 88 },
    { location: 'Line 7', usage: 70 }
  ];

  // Alerts data
  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'High Water Consumption',
      description: '75% above limit - Check for issues',
      time: 'Now'
    },
    {
      id: 2,
      type: 'success',
      title: 'Maintenance Scheduled',
      description: 'Next week',
      time: 'Tuesday'
    },
    {
      id: 3,
      type: 'info',
      title: 'Policy Update',
      description: 'New Guidelines',
      time: 'Effective Immediately'
    }
  ];

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle size={20} color="#f59e0b" />;
      case 'success':
        return <CheckCircle size={20} color="#22c55e" />;
      case 'info':
        return <AlertCircle size={20} color="#3b82f6" />;
      default:
        return <AlertCircle size={20} color="#6b7280" />;
    }
  };

  return (
    <div className="water-insights">
      {/* Header */}
      <header className="insights-header">
        <div className="header-left">
          <button className="back-btn" onClick={onBack}>
            <ArrowLeft size={20} />
          </button>
          <div className="company-logo">My Company</div>
          <h1>Dashboard</h1>
        </div>
        <div className="header-right">
          <button className="header-btn">refresh</button>
          <button className="header-btn">notifications</button>
          <button className="header-btn">reports</button>
          <button className="header-btn">profile</button>
        </div>
      </header>

      <div className="insights-content">
        <div className="insights-main">
          <h2>Water</h2>

          {/* Monthly Usage Chart */}
          <div className="chart-section">
            <h3>Monthly Water Usage</h3>
            <p className="chart-subtitle">Usage Liters</p>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="usage" 
                    stroke="#8884d8" 
                    strokeWidth={3}
                    dot={{ fill: '#8884d8', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Department Usage */}
          <div className="chart-section">
            <h3>Water Usage by Department</h3>
            <div className="pie-chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="pie-legend">
                {departmentData.map((item, index) => (
                  <div key={index} className="legend-item">
                    <div 
                      className="legend-color" 
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hotspot Identification */}
          <div className="chart-section">
            <h3>Hotspot Identification</h3>
            <p className="chart-subtitle">Usage Hotspots</p>
            <p className="chart-subtitle">Usage in Liters</p>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={hotspotData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="location" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="usage" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
              <p className="chart-subtitle">Locations</p>
            </div>
          </div>

          {/* Cost Impact */}
          <div className="cost-impact-section">
            <h3>Cost Impact</h3>
            <p className="cost-subtitle">Financial implications of sustainability practices</p>
            <button className="view-costs-btn">View Costs</button>
            <div className="cost-metrics">
              <div className="cost-item">
                <span className="cost-label">Estimated Savings</span>
                <span className="cost-value">$2000</span>
                <span className="cost-note">+$500</span>
              </div>
              <div className="cost-item">
                <span className="cost-label">Cost of Waste</span>
                <span className="cost-value">$1500</span>
                <span className="cost-note">-$300</span>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts Sidebar */}
        <aside className="insights-sidebar">
          <div className="alerts-panel">
            {alerts.map((alert) => (
              <div key={alert.id} className={`alert-item alert-${alert.type}`}>
                <div className="alert-icon">
                  {getAlertIcon(alert.type)}
                </div>
                <div className="alert-content">
                  <div className="alert-title">{alert.title}</div>
                  <div className="alert-description">{alert.description}</div>
                </div>
                <div className="alert-time">{alert.time}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default WaterInsights;
