import React, { useState } from 'react';
import { Bell, RotateCcw, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import KPITile from './KPITile';
import AlertsPanel from './AlertsPanel';
import WaterInsights from './WaterInsights';
import './Dashboard.css';

const Dashboard = () => {
  const [currentView, setCurrentView] = useState('main');
  const [showAlerts, setShowAlerts] = useState(false);

  // Dummy data for KPIs
  const kpiData = {
    energy: {
      value: '1500 kWh',
      status: 'On Track',
      statusColor: '#22c55e',
      progress: 75
    },
    emissions: {
      value: '150 gCO2',
      status: 'On Track',
      statusColor: '#22c55e',
      progress: 68
    },
    overall: {
      value: '85%',
      status: 'On Track',
      statusColor: '#22c55e',
      progress: 85
    },
    water: {
      value: '12000 L',
      status: 'On Track',
      statusColor: '#22c55e',
      progress: 60
    },
    waste: {
      value: '300 kg',
      status: 'Over Limit',
      statusColor: '#ef4444',
      progress: 120
    }
  };

  // Dummy alerts data
  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'High Energy Consumption',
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

  const handleTileClick = (type) => {
    if (type === 'water') {
      setCurrentView('water');
    }
    // Add other insights views here
  };

  const handleRefresh = () => {
    // Refresh data logic
    console.log('Refreshing data...');
  };

  if (currentView === 'water') {
    return <WaterInsights onBack={() => setCurrentView('main')} />;
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="company-logo">My Company</div>
          <h1>Dashboard</h1>
        </div>
        <div className="header-right">
          <button className="header-btn" onClick={handleRefresh}>
            <RotateCcw size={16} />
            refresh
          </button>
          <button className="header-btn" onClick={() => setShowAlerts(!showAlerts)}>
            <Bell size={16} />
            notifications
          </button>
          <button className="header-btn">reports</button>
          <button className="header-btn">profile</button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="main-content">
          {/* KPI Section */}
          <section className="kpi-section">
            <h2>Key Performance Indicators</h2>
            <div className="kpi-grid">
              <KPITile
                title="Energy"
                value={kpiData.energy.value}
                status={kpiData.energy.status}
                statusColor={kpiData.energy.statusColor}
                progress={kpiData.energy.progress}
                onClick={() => handleTileClick('energy')}
              />
              <KPITile
                title="Emissions"
                value={kpiData.emissions.value}
                status={kpiData.emissions.status}
                statusColor={kpiData.emissions.statusColor}
                progress={kpiData.emissions.progress}
                onClick={() => handleTileClick('emissions')}
              />
              <KPITile
                title="Overall Performance"
                value={kpiData.overall.value}
                status={kpiData.overall.status}
                statusColor={kpiData.overall.statusColor}
                progress={kpiData.overall.progress}
                onClick={() => handleTileClick('overall')}
              />
              <KPITile
                title="Water"
                value={kpiData.water.value}
                status={kpiData.water.status}
                statusColor={kpiData.water.statusColor}
                progress={kpiData.water.progress}
                onClick={() => handleTileClick('water')}
              />
              <KPITile
                title="Waste"
                value={kpiData.waste.value}
                status={kpiData.waste.status}
                statusColor={kpiData.waste.statusColor}
                progress={kpiData.waste.progress}
                onClick={() => handleTileClick('waste')}
              />
            </div>
          </section>
        </div>

        {/* Alerts Panel */}
        <aside className="alerts-sidebar">
          <AlertsPanel alerts={alerts} />
        </aside>
      </div>

      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <span>© 2025 Sustainability Inc.</span>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
