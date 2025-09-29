import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Zap } from 'lucide-react';
import { ScheduleData } from '../data/scheduleData';

interface MetroLineMapProps {
  data: ScheduleData;
  mode: string;
}

const MetroLineMap: React.FC<MetroLineMapProps> = ({ data, mode }) => {
  const [activeTrains, setActiveTrains] = useState<number[]>([]);

  const stations = [
    { name: 'Aluva', x: 10, y: 20, demand: data.passengerDemand['Aluva'] },
    { name: 'Puzhuthivakkam', x: 25, y: 35, demand: data.passengerDemand['Puzhuthivakkam'] },
    { name: 'Kalamassery', x: 40, y: 50, demand: data.passengerDemand['Kalamassery'] },
    { name: 'Edapally', x: 55, y: 40, demand: data.passengerDemand['Edapally'] },
    { name: 'Kaloor', x: 70, y: 55, demand: data.passengerDemand['Kaloor'] },
    { name: 'Lissie', x: 85, y: 45, demand: data.passengerDemand['Lissie'] },
    { name: 'M.G. Road', x: 75, y: 70, demand: data.passengerDemand['M.G. Road'] },
    { name: 'Town Hall', x: 90, y: 80, demand: data.passengerDemand['Town Hall'] }
  ];

  useEffect(() => {
    // Simulate moving trains
    const interval = setInterval(() => {
      const currentHour = new Date().getHours();
      const trainCount = data.trainSchedule[`${currentHour % 12 || 12}${currentHour >= 12 ? 'PM' : 'AM'}`] || 5;
      setActiveTrains(Array.from({ length: trainCount }, (_, i) => i));
    }, 2000);

    return () => clearInterval(interval);
  }, [data.trainSchedule]);

  const getStationIntensity = (demand: number) => {
    const maxDemand = Math.max(...Object.values(data.passengerDemand));
    const intensity = (demand / maxDemand) * 100;
    
    if (mode === 'festival') {
      if (intensity > 80) return 'shadow-2xl shadow-yellow-400/50 bg-gradient-to-r from-yellow-400 to-orange-500';
      if (intensity > 60) return 'shadow-xl shadow-yellow-300/40 bg-gradient-to-r from-yellow-300 to-yellow-500';
      if (intensity > 40) return 'shadow-lg shadow-yellow-200/30 bg-gradient-to-r from-yellow-200 to-yellow-400';
      return 'shadow-md shadow-yellow-100/20 bg-gradient-to-r from-yellow-100 to-yellow-300';
    }
    
    if (intensity > 80) return 'shadow-2xl shadow-red-400/50 bg-gradient-to-r from-red-400 to-red-600';
    if (intensity > 60) return 'shadow-xl shadow-orange-300/40 bg-gradient-to-r from-orange-400 to-red-500';
    if (intensity > 40) return 'shadow-lg shadow-yellow-200/30 bg-gradient-to-r from-yellow-400 to-orange-500';
    return 'shadow-md shadow-emerald-100/20 bg-gradient-to-r from-emerald-300 to-emerald-500';
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Navigation className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">Live Metro Line Map</h3>
            <p className="text-sm text-gray-600">Real-time train positions and station demand</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-purple-100 px-3 py-1 rounded-full">
          <Zap className="w-4 h-4 text-purple-600" />
          <span className="text-sm font-medium text-purple-700">{activeTrains.length} Active Trains</span>
        </div>
      </div>

      {/* Metro Line Map */}
      <div className="relative h-80 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl overflow-hidden border-2 border-gray-200">
        {/* Metro Line Path */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <path
            d={`M ${stations.map(s => `${s.x} ${s.y}`).join(' L ')}`}
            stroke="url(#lineGradient)"
            strokeWidth="0.8"
            fill="none"
            className="drop-shadow-lg"
          />
        </svg>

        {/* Stations */}
        {stations.map((station, index) => (
          <div
            key={station.name}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 animate-slide-up"
            style={{ 
              left: `${station.x}%`, 
              top: `${station.y}%`,
              animationDelay: `${index * 150}ms`
            }}
          >
            {/* Station Glow Effect */}
            <div className={`absolute inset-0 rounded-full animate-pulse ${getStationIntensity(station.demand)} opacity-60`}></div>
            
            {/* Station Icon */}
            <div className={`relative w-6 h-6 rounded-full flex items-center justify-center ${getStationIntensity(station.demand)} transform hover:scale-125 transition-all duration-300 cursor-pointer group`}>
              <MapPin className="w-3 h-3 text-white" />
              
              {/* Station Tooltip */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                <div className="font-medium">{station.name}</div>
                <div className="text-gray-300">{station.demand} passengers</div>
              </div>
            </div>
          </div>
        ))}

        {/* Moving Trains */}
        {activeTrains.map((trainId, index) => {
          const progress = ((Date.now() / 3000 + index * 0.3) % 1);
          const stationIndex = Math.floor(progress * (stations.length - 1));
          const nextStationIndex = Math.min(stationIndex + 1, stations.length - 1);
          const localProgress = (progress * (stations.length - 1)) % 1;
          
          const currentStation = stations[stationIndex];
          const nextStation = stations[nextStationIndex];
          
          const x = currentStation.x + (nextStation.x - currentStation.x) * localProgress;
          const y = currentStation.y + (nextStation.y - currentStation.y) * localProgress;

          return (
            <div
              key={trainId}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
              style={{ 
                left: `${x}%`, 
                top: `${y}%`,
                transition: 'all 0.5s ease-in-out'
              }}
            >
              <div className={`w-4 h-4 rounded-full flex items-center justify-center shadow-lg ${
                mode === 'festival' 
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 animate-bounce' 
                  : mode === 'simulation'
                  ? 'bg-gradient-to-r from-blue-400 to-emerald-500 animate-pulse'
                  : 'bg-gradient-to-r from-blue-500 to-emerald-500'
              }`}>
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              
              {/* Train Trail Effect */}
              <div className={`absolute inset-0 rounded-full animate-ping ${
                mode === 'festival' ? 'bg-yellow-400' : 'bg-blue-400'
              } opacity-30`}></div>
            </div>
          );
        })}

        {/* Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-4 left-4 w-2 h-2 bg-blue-400 rounded-full animate-pulse opacity-60"></div>
          <div className="absolute top-8 right-8 w-1 h-1 bg-emerald-400 rounded-full animate-bounce opacity-40"></div>
          <div className="absolute bottom-6 left-12 w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse opacity-50"></div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-emerald-300 to-emerald-500 rounded-full"></div>
          <span className="text-gray-600">Low Demand</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
          <span className="text-gray-600">High Demand</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-gray-600">Active Trains</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
          <span className="text-gray-600">Metro Stations</span>
        </div>
      </div>
    </div>
  );
};

export default MetroLineMap;