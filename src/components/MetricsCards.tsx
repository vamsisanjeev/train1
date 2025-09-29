import React from 'react';
import { Battery, Users, DollarSign, Gauge, TrendingUp, Clock } from 'lucide-react';
import { ScheduleData } from '../data/scheduleData';

interface MetricsCardsProps {
  data: ScheduleData;
  mode: string;
}

const MetricsCards: React.FC<MetricsCardsProps> = ({ data, mode }) => {
  const metrics = [
    {
      title: 'Energy Savings',
      value: `${data.metrics.energySavings}%`,
      icon: Battery,
      color: 'emerald',
      gradient: 'from-emerald-400 to-emerald-600',
      progress: data.metrics.energySavings
    },
    {
      title: 'Passenger Satisfaction',
      value: `${data.metrics.passengerSatisfaction}%`,
      icon: Users,
      color: 'blue',
      gradient: 'from-blue-400 to-blue-600',
      progress: data.metrics.passengerSatisfaction
    },
    {
      title: 'Cost Optimization',
      value: `₹${data.metrics.costSavings}L`,
      icon: DollarSign,
      color: 'yellow',
      gradient: 'from-yellow-400 to-yellow-600',
      progress: 75
    },
    {
      title: 'System Efficiency',
      value: `${data.metrics.systemEfficiency}%`,
      icon: Gauge,
      color: 'purple',
      gradient: 'from-purple-400 to-purple-600',
      progress: data.metrics.systemEfficiency
    },
    {
      title: 'Peak Performance',
      value: `${data.metrics.peakPerformance}%`,
      icon: TrendingUp,
      color: 'red',
      gradient: 'from-red-400 to-red-600',
      progress: data.metrics.peakPerformance
    },
    {
      title: 'On-Time Rate',
      value: `${data.metrics.onTimeRate}%`,
      icon: Clock,
      color: 'indigo',
      gradient: 'from-indigo-400 to-indigo-600',
      progress: data.metrics.onTimeRate
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <div
            key={metric.title}
            className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-100 hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${metric.gradient} flex items-center justify-center shadow-lg`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              {mode !== 'normal' && (
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              )}
            </div>
            
            <h3 className="text-sm font-medium text-gray-600 mb-1">{metric.title}</h3>
            <p className="text-2xl font-bold text-gray-800 mb-3">{metric.value}</p>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full bg-gradient-to-r ${metric.gradient} transition-all duration-1000 ease-out`}
                style={{ width: `${metric.progress}%` }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MetricsCards;