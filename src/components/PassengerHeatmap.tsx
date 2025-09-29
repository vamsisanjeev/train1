import React from 'react';
import { Users, MapPin, TrendingUp, Flame, Zap } from 'lucide-react';
import { ScheduleData } from '../data/scheduleData';

interface PassengerHeatmapProps {
  data: ScheduleData;
  mode: string;
}

const PassengerHeatmap: React.FC<PassengerHeatmapProps> = ({ data, mode }) => {
  const stations = Object.keys(data.passengerDemand);
  
  const getIntensityColor = (demand: number, maxDemand: number) => {
    const intensity = (demand / maxDemand) * 100;
    if (mode === 'festival') {
      if (intensity > 80) return 'bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg shadow-yellow-400/50 animate-pulse';
      if (intensity > 60) return 'bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-md shadow-yellow-300/40';
      if (intensity > 40) return 'bg-gradient-to-br from-yellow-200 to-yellow-400 shadow-sm shadow-yellow-200/30';
      if (intensity > 20) return 'bg-gradient-to-br from-yellow-100 to-yellow-300';
      return 'bg-gradient-to-br from-gray-100 to-yellow-200';
    }
    
    if (intensity > 80) return 'bg-gradient-to-br from-red-400 to-red-600 shadow-lg shadow-red-400/50 animate-pulse';
    if (intensity > 60) return 'bg-gradient-to-br from-orange-400 to-red-500 shadow-md shadow-orange-400/40';
    if (intensity > 40) return 'bg-gradient-to-br from-yellow-400 to-orange-500 shadow-sm shadow-yellow-400/30';
    if (intensity > 20) return 'bg-gradient-to-br from-emerald-300 to-yellow-400';
    return 'bg-gradient-to-br from-emerald-100 to-emerald-300';
  };

  const getIntensityIcon = (demand: number, maxDemand: number) => {
    const intensity = (demand / maxDemand) * 100;
    if (intensity > 80) return <Flame className="w-4 h-4 text-white animate-bounce" />;
    if (intensity > 60) return <Zap className="w-4 h-4 text-white" />;
    if (intensity > 40) return <TrendingUp className="w-4 h-4 text-white" />;
    return <Users className="w-3 h-3 text-white" />;
  };

  const maxDemand = Math.max(...Object.values(data.passengerDemand));

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-lg flex items-center justify-center shadow-lg">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">Passenger Demand Heatmap</h3>
            <p className="text-sm text-gray-600">Station-wise passenger flow visualization</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-gradient-to-r from-gray-100 to-gray-200 px-3 py-2 rounded-full shadow-sm">
          <TrendingUp className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Real-time Data</span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="space-y-3">
        {stations.map((station, stationIndex) => {
          const demand = data.passengerDemand[station];
          const colorClass = getIntensityColor(demand, maxDemand);
          const intensityIcon = getIntensityIcon(demand, maxDemand);
          
          return (
            <div 
              key={station} 
              className="flex items-center space-x-4 animate-slide-up"
              style={{ animationDelay: `${stationIndex * 100}ms` }}
            >
              <div className="w-36 flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700 truncate">
                  {station}
                </span>
              </div>
              
              <div className="flex-1 relative">
                <div className="flex items-center space-x-2">
                  {/* Demand Bar */}
                  <div className="flex-1 h-10 bg-gray-100 rounded-lg overflow-hidden shadow-inner">
                    <div
                      className={`h-full ${colorClass} transition-all duration-1000 ease-out flex items-center justify-between px-3 relative overflow-hidden`}
                      style={{ 
                        width: `${(demand / maxDemand) * 100}%`,
                      }}
                    >
                      {/* Intensity Icon */}
                      <div className="flex-shrink-0">
                        {intensityIcon}
                      </div>
                      
                      {/* Demand Number */}
                      {demand > maxDemand * 0.3 && (
                        <span className="text-xs font-bold text-white drop-shadow-lg">
                          {demand}
                        </span>
                      )}
                      
                      {/* Animated Particles for High Demand */}
                      {demand > maxDemand * 0.8 && (
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute top-1 left-2 w-1 h-1 bg-white rounded-full animate-bounce opacity-60"></div>
                          <div className="absolute top-2 right-4 w-1 h-1 bg-white rounded-full animate-bounce opacity-40" style={{ animationDelay: '0.5s' }}></div>
                          <div className="absolute bottom-1 left-1/2 w-1 h-1 bg-white rounded-full animate-bounce opacity-50" style={{ animationDelay: '1s' }}></div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Demand Number */}
                  <div className="w-20 text-right">
                    <div className="text-sm font-bold text-gray-800">{demand}</div>
                    <div className="text-xs text-gray-500">passengers</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-center space-x-6 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-br from-emerald-100 to-emerald-300 rounded"></div>
            <span className="text-gray-600">Low (0-500)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-br from-yellow-300 to-orange-400 rounded"></div>
            <span className="text-gray-600">Moderate (500-1000)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-br from-orange-400 to-red-500 rounded"></div>
            <span className="text-gray-600">High (1000-1500)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-br from-red-400 to-red-600 rounded"></div>
            <span className="text-gray-600">Very High (1500+)</span>
          </div>
          {mode === 'festival' && (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded animate-pulse"></div>
              <span className="text-gray-600 font-medium">Festival Rush</span>
            </div>
          )}
          {mode === 'simulation' && (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gradient-to-br from-blue-400 to-emerald-500 rounded animate-pulse"></div>
              <span className="text-gray-600 font-medium">AI Optimized</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PassengerHeatmap;