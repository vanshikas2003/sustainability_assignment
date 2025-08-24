import React from 'react';
import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';

const AlertsPanel = ({ alerts }) => {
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
    <div className="alerts-panel">
      <h3>Critical Alerts</h3>
      <div className="alerts-list">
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
    </div>
  );
};

export default AlertsPanel;
