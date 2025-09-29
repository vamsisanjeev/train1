import React from 'react';
import { AlertTriangle, CheckCircle, Clock, Users, Brain as Train, Zap } from 'lucide-react';
import { ScheduleData } from '../data/scheduleData';

interface AlertsPanelProps {
  data: ScheduleData;
  mode: string;
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({ data, mode }) => {
  const getAlerts = () => {
    const alerts = [...data.alerts];
    
    if (mode === 'festival') {
      alerts.unshift({
        id: 'festival-1',
        type: 'info' as const,
        title: 'Festival Mode Active',
        message: '25% extra trains deployed for festival rush',
        time: 'Now',
        icon: 'sparkles'
      });
    }
    
    if (mode === 'simulation') {
      alerts.unshift({
        id: 'sim-1',
        type: 'success' as const,
        title: 'AI Optimization Complete',
        message: 'Schedule optimized for 15% better efficiency',
        time: 'Just now',
        icon: 'zap'
      });
    }
    
    return alerts;
  };

  const getIcon = (iconType: string, alertType: string) => {
    const iconProps = "w-5 h-5";
    
    switch (iconType) {
      case 'sparkles':
        return <Zap className={`${iconProps} text-yellow-600`} />;
      case 'zap':
        return <Zap className={`${iconProps} text-blue-600`} />;
      case 'train':
        return <Train className={`${iconProps} text-purple-600`} />;
      case 'users':
        return <Users className={`${iconProps} text-emerald-600`} />;
      case 'clock':
        return <Clock className={`${iconProps} text-orange-600`} />;
      default:
        if (alertType === 'warning') return <AlertTriangle className={`${iconProps} text-yellow-600`} />;
        if (alertType === 'success') return <CheckCircle className={`${iconProps} text-emerald-600`} />;
        return <AlertTriangle className={`${iconProps} text-red-600`} />;
    }
  };

  const getAlertStyle = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100';
      case 'info':
        return 'bg-blue-50 border-blue-200 hover:bg-blue-100';
      default:
        return 'bg-red-50 border-red-200 hover:bg-red-100';
    }
  };

  const alerts = getAlerts();

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">System Alerts</h3>
            <p className="text-sm text-gray-600">Real-time notifications and updates</p>
          </div>
        </div>
        <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
          {alerts.length} Active
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts.map((alert, index) => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border transition-all duration-300 hover:shadow-md cursor-pointer animate-slide-up ${getAlertStyle(alert.type)}`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-0.5">
                {getIcon(alert.icon || '', alert.type)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-gray-800 mb-1">
                  {alert.title}
                </h4>
                <p className="text-sm text-gray-600 mb-2 leading-relaxed">
                  {alert.message}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{alert.time}</span>
                  {(mode === 'festival' && index === 0) || (mode === 'simulation' && index === 0) ? (
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-xs text-green-600 font-medium">Live</span>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-emerald-600">
              {alerts.filter(a => a.type === 'success').length}
            </div>
            <div className="text-xs text-gray-600">Resolved</div>
          </div>
          <div>
            <div className="text-lg font-bold text-yellow-600">
              {alerts.filter(a => a.type === 'warning').length}
            </div>
            <div className="text-xs text-gray-600">Warnings</div>
          </div>
          <div>
            <div className="text-lg font-bold text-red-600">
              {alerts.filter(a => a.type === 'error').length}
            </div>
            <div className="text-xs text-gray-600">Critical</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertsPanel;