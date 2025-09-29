import React, { useState, useEffect } from 'react';
import { Clock, Users, MapPin, Gift, Star, Zap, ArrowRight } from 'lucide-react';

const PassengerMobileApp: React.FC = () => {
  const [nextTrain, setNextTrain] = useState(3);
  const [crowdLevel, setCrowdLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [rewardPoints, setRewardPoints] = useState(1250);

  useEffect(() => {
    const interval = setInterval(() => {
      setNextTrain(prev => prev > 0 ? prev - 1 : 8);
      setCrowdLevel(['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as 'low' | 'medium' | 'high');
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const getCrowdColor = (level: string) => {
    switch (level) {
      case 'low': return 'from-emerald-400 to-emerald-600';
      case 'medium': return 'from-yellow-400 to-orange-500';
      case 'high': return 'from-red-400 to-red-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getCrowdIcon = (level: string) => {
    switch (level) {
      case 'low': return '😊';
      case 'medium': return '😐';
      case 'high': return '😰';
      default: return '😊';
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">Passenger Mobile App</h3>
            <p className="text-sm text-gray-600">Real-time passenger experience</p>
          </div>
        </div>
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 px-3 py-1 rounded-full">
          <span className="text-sm font-medium text-purple-700">Live Preview</span>
        </div>
      </div>

      {/* Mobile App Mockup */}
      <div className="max-w-sm mx-auto">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-1 shadow-2xl">
          <div className="bg-white rounded-3xl p-6 space-y-6">
            {/* Header */}
            <div className="text-center">
              <h4 className="text-lg font-bold text-gray-800">Kochi Metro</h4>
              <p className="text-sm text-gray-600">M.G. Road Station</p>
            </div>

            {/* Next Train Card */}
            <div className="bg-gradient-to-r from-blue-50 to-emerald-50 rounded-2xl p-4 border border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-gray-800">Next Train</span>
                </div>
                <div className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-bold">
                  LIVE
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2 animate-pulse">
                  {nextTrain}
                </div>
                <div className="text-sm text-gray-600">minutes away</div>
                
                {/* Animated Train */}
                <div className="mt-4 relative">
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full animate-pulse" 
                         style={{ width: `${((8 - nextTrain) / 8) * 100}%` }}></div>
                  </div>
                  <div className="absolute -top-1 bg-blue-600 w-4 h-4 rounded-full animate-bounce"
                       style={{ left: `${((8 - nextTrain) / 8) * 100}%` }}></div>
                </div>
              </div>
            </div>

            {/* Crowd Level */}
            <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-800">Crowd Level</span>
                </div>
                <span className="text-2xl">{getCrowdIcon(crowdLevel)}</span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Current Status</span>
                  <span className={`font-medium capitalize ${
                    crowdLevel === 'low' ? 'text-emerald-600' : 
                    crowdLevel === 'medium' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {crowdLevel}
                  </span>
                </div>
                
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${getCrowdColor(crowdLevel)} transition-all duration-1000 ${
                    crowdLevel === 'high' ? 'animate-pulse' : ''
                  }`} 
                       style={{ 
                         width: crowdLevel === 'low' ? '30%' : 
                                crowdLevel === 'medium' ? '65%' : '90%' 
                       }}></div>
                </div>
              </div>
            </div>

            {/* Rewards Card */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-4 border border-yellow-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Gift className="w-5 h-5 text-yellow-600" />
                  <span className="font-semibold text-gray-800">Metro Rewards</span>
                </div>
                <Star className="w-5 h-5 text-yellow-500 animate-spin" style={{ animationDuration: '3s' }} />
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Your Points</span>
                  <span className="text-lg font-bold text-yellow-600">{rewardPoints.toLocaleString()}</span>
                </div>
                
                <div className="bg-white rounded-lg p-3 border border-yellow-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-gray-800">Off-Peak Bonus</div>
                      <div className="text-xs text-gray-600">Travel before 8 AM</div>
                    </div>
                    <div className="flex items-center space-x-1 text-emerald-600">
                      <Zap className="w-4 h-4" />
                      <span className="text-sm font-bold">+50 pts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Route Map</span>
              </button>
              <button className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 px-4 rounded-xl font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all duration-200 flex items-center justify-center space-x-2">
                <ArrowRight className="w-4 h-4" />
                <span>Buy Ticket</span>
              </button>
            </div>

            {/* Bottom Indicator */}
            <div className="flex justify-center">
              <div className="w-32 h-1 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* App Features */}
      <div className="mt-6 grid grid-cols-3 gap-4 text-center text-xs">
        <div>
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-gray-600">Real-time Updates</span>
        </div>
        <div>
          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-gray-600">Crowd Insights</span>
        </div>
        <div>
          <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Gift className="w-4 h-4 text-yellow-600" />
          </div>
          <span className="text-gray-600">Reward System</span>
        </div>
      </div>
    </div>
  );
};

export default PassengerMobileApp;