import React, { useEffect, useState } from 'react';
import { Brain as Train, Clock, Info, Zap } from 'lucide-react';
import { ScheduleData } from '../data/scheduleData';

interface TrainTimelineProps {
  data: ScheduleData;
  mode: string;
}

const TrainTimeline: React.FC<TrainTimelineProps> = ({ data, mode }) => {
  const [animatedTrains, setAnimatedTrains] = useState<{ [key: string]: number }>({});
  const [hoveredHour, setHoveredHour] = useState<string | null>(null);
  const [trainPositions, setTrainPositions] = useState<{ [key: string]: number[] }>({});

  useEffect(() => {
    // Animate train counts when mode changes
    const newCounts: { [key: string]: number } = {};
    Object.entries(data.trainSchedule).forEach(([hour, count]) => {
      newCounts[hour] = 0;
    });
    setAnimatedTrains(newCounts);

    const timer = setTimeout(() => {
      setAnimatedTrains(data.trainSchedule);
      
      // Initialize train positions for animation
      const positions: { [key: string]: number[] } = {};
      Object.entries(data.trainSchedule).forEach(([hour, count]) => {
        positions[hour] = Array.from({ length: count }, (_, i) => 
          (i / Math.max(count - 1, 1)) * 80 + 10
        );
      });
      setTrainPositions(positions);
    }, 300);

    // Animate train movements
    const moveInterval = setInterval(() => {
      setTrainPositions(prev => ({ ...prev }));
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearInterval(moveInterval);
    };
  }, [data.trainSchedule, mode]);

  const hours = Object.keys(data.trainSchedule).sort();
  const maxTrains = Math.max(...Object.values(data.trainSchedule));

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
            <Train className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">Train Schedule Timeline</h3>
            <p className="text-sm text-gray-600">Real-time train deployment across peak hours</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full">
          <Clock className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Live Schedule</span>
        </div>
      </div>

      <div className="relative">
        {/* Timeline Grid */}
        <div className="grid grid-cols-6 lg:grid-cols-8 gap-4">
          {hours.map((hour, index) => {
            const trainCount = animatedTrains[hour] || 0;
            const positions = trainPositions[hour] || [];
            const heightPercentage = (trainCount / maxTrains) * 100;
            const isHovered = hoveredHour === hour;
            const isPeakHour = trainCount > maxTrains * 0.7;
            
            return (
              <div 
                key={hour} 
                className="text-center relative"
                onMouseEnter={() => setHoveredHour(hour)}
                onMouseLeave={() => setHoveredHour(null)}
              >
                <div className="relative h-48 mb-3">
                  {/* Background Track */}
                  <div className={`absolute bottom-0 w-full h-full bg-gradient-to-t from-gray-100 to-gray-50 rounded-lg border-2 transition-all duration-300 ${
                    isHovered ? 'border-blue-400 shadow-lg' : 'border-gray-200'
                  }`}></div>
                  
                  {/* Train Bar */}
                  <div
                    className={`absolute bottom-0 w-full rounded-lg transition-all duration-1000 ease-out relative overflow-hidden ${
                      mode === 'festival' 
                        ? 'bg-gradient-to-t from-yellow-400 to-orange-500 shadow-lg shadow-yellow-400/30' 
                        : mode === 'simulation'
                        ? 'bg-gradient-to-t from-blue-400 to-emerald-500 shadow-lg shadow-blue-400/30'
                        : 'bg-gradient-to-t from-blue-500 to-emerald-500 shadow-lg shadow-blue-500/20'
                    }`}
                    style={{ height: `${heightPercentage}%` }}
                  >
                    {/* Shimmer Effect */}
                    {isHovered && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                    )}

                    {/* Individual Train Icons */}
                    {positions.map((position, trainIndex) => (
                      <div
                        key={trainIndex}
                        className="absolute transform -translate-x-1/2"
                        style={{ 
                          left: `${position}%`,
                          top: `${10 + (trainIndex % 3) * 15}px`,
                          transition: 'all 0.8s ease-in-out'
                        }}
                      >
                        <Train 
                          className={`w-4 h-4 text-white drop-shadow-lg ${
                            mode === 'festival' 
                              ? 'animate-bounce' 
                              : mode === 'simulation'
                              ? 'animate-pulse'
                              : 'hover:animate-spin'
                          }`}
                          style={{ 
                            animationDelay: `${(index * 200) + (trainIndex * 100)}ms`,
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Enhanced Train Count Display */}
                  <div className={`absolute top-2 right-2 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded-full shadow-lg transition-all duration-300 ${
                    isPeakHour 
                      ? 'bg-red-500/90 text-white animate-pulse' 
                      : 'bg-white/90 text-gray-800'
                  }`}>
                    {trainCount}
                  </div>

                  {/* Peak Hour Indicator */}
                  {isPeakHour && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-1 py-0.5 rounded-full animate-pulse">
                      <Zap className="w-3 h-3" />
                    </div>
                  )}

                  {/* Hover Details */}
                  {isHovered && (
                    <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-3 py-2 rounded-lg shadow-lg z-10 animate-fade-in">
                      <div className="text-center">
                        <div className="font-bold">{hour}</div>
                        <div>{trainCount} Active Trains</div>
                        <div className="text-gray-300">
                          {isPeakHour ? 'Peak Hour' : 'Regular Service'}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Hour Label */}
                <div className={`text-sm font-medium transition-colors duration-200 ${
                  isHovered ? 'text-blue-600' : 'text-gray-700'
                }`}>
                  {hour}
                </div>
                <div className={`text-xs mt-1 transition-colors duration-200 ${
                  isPeakHour ? 'text-red-600 font-medium' : 'text-gray-500'
                }`}>
                  {trainCount} trains
                </div>
              </div>
            );
          })}
        </div>

        {/* Peak Hour Indicator */}
        <div className="mt-6 flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-red-400 to-red-600 rounded-full"></div>
            <span className="text-gray-600">Peak Hours</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"></div>
            <span className="text-gray-600">Regular Service</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-gray-300 to-gray-400 rounded-full"></div>
            <span className="text-gray-600">Off-Peak</span>
          </div>
          {mode !== 'normal' && (
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full animate-pulse ${
                mode === 'festival' ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 'bg-gradient-to-r from-blue-400 to-emerald-500'
              }`}></div>
              <span className="text-gray-600 font-medium">{mode === 'festival' ? 'Festival Mode' : 'AI Optimized'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrainTimeline;