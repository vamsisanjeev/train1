import React, { useState, useEffect } from 'react';
import { X, CloudRain, Users, AlertTriangle, Zap, TrendingUp, Clock, MapPin } from 'lucide-react';
import { ScheduleData } from '../data/scheduleData';

interface WhatIfSimulatorProps {
  onClose: () => void;
  currentData: ScheduleData;
}

const WhatIfSimulator: React.FC<WhatIfSimulatorProps> = ({ onClose, currentData }) => {
  const [selectedScenario, setSelectedScenario] = useState<string>('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResults, setSimulationResults] = useState<any>(null);
  const [animatedTrains, setAnimatedTrains] = useState<number[]>([]);

  const scenarios = [
    {
      id: 'rain',
      title: 'Heavy Rain Alert',
      description: 'Sudden heavy rainfall affecting passenger flow',
      icon: CloudRain,
      color: 'from-blue-500 to-cyan-500',
      impact: 'High passenger demand, slower train speeds'
    },
    {
      id: 'strike',
      title: 'Bus Strike',
      description: 'City bus strike increases metro demand by 200%',
      icon: Users,
      color: 'from-red-500 to-orange-500',
      impact: 'Massive passenger surge, need extra trains'
    },
    {
      id: 'event',
      title: 'Stadium Event',
      description: 'Major cricket match at nearby stadium',
      icon: AlertTriangle,
      color: 'from-purple-500 to-pink-500',
      impact: 'Concentrated demand at specific stations'
    }
  ];

  const runSimulation = (scenarioId: string) => {
    setSelectedScenario(scenarioId);
    setIsSimulating(true);
    setAnimatedTrains([]);

    // Simulate AI processing
    setTimeout(() => {
      const scenario = scenarios.find(s => s.id === scenarioId);
      let results;

      switch (scenarioId) {
        case 'rain':
          results = {
            title: 'Rain Response Strategy',
            changes: [
              'Reduced train speed by 15% for safety',
              'Increased frequency by 25% to handle delays',
              'Extended service hours by 30 minutes',
              'Activated covered walkway heating'
            ],
            metrics: {
              efficiency: 72,
              satisfaction: 88,
              energySavings: 12,
              onTimeRate: 91
            },
            trainAdjustments: {
              '7AM': 12, '8AM': 18, '9AM': 20, '10AM': 15
            },
            rerouting: [
              { from: 'Edapally', to: 'Kaloor', reason: 'Waterlogging bypass' },
              { from: 'M.G. Road', to: 'Town Hall', reason: 'Alternative route' }
            ]
          };
          break;
        case 'strike':
          results = {
            title: 'Bus Strike Emergency Response',
            changes: [
              'Deployed all available trains (300% capacity)',
              'Activated express services on main line',
              'Extended operating hours to 1 AM',
              'Emergency crowd control at major stations'
            ],
            metrics: {
              efficiency: 95,
              satisfaction: 82,
              energySavings: 8,
              onTimeRate: 89
            },
            trainAdjustments: {
              '7AM': 20, '8AM': 25, '9AM': 28, '10AM': 22
            },
            rerouting: [
              { from: 'Aluva', to: 'Edapally', reason: 'Express service' },
              { from: 'Kaloor', to: 'Town Hall', reason: 'Skip intermediate stops' }
            ]
          };
          break;
        case 'event':
          results = {
            title: 'Stadium Event Management',
            changes: [
              'Pre-positioned trains near stadium stations',
              'Implemented crowd flow management',
              'Coordinated with event organizers',
              'Special post-event evacuation schedule'
            ],
            metrics: {
              efficiency: 87,
              satisfaction: 93,
              energySavings: 15,
              onTimeRate: 96
            },
            trainAdjustments: {
              '7AM': 8, '8AM': 15, '9AM': 25, '10AM': 18
            },
            rerouting: [
              { from: 'Kaloor', to: 'Stadium', reason: 'Event shuttle service' },
              { from: 'M.G. Road', to: 'Stadium', reason: 'Direct event line' }
            ]
          };
          break;
      }

      setSimulationResults(results);
      
      // Animate trains
      const trainCount = Object.values(results.trainAdjustments).reduce((a, b) => a + b, 0);
      setAnimatedTrains(Array.from({ length: Math.min(trainCount, 20) }, (_, i) => i));
      
      setIsSimulating(false);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">What-If Scenario Simulator</h2>
                <p className="text-purple-100">AI-powered emergency response planning</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {!selectedScenario ? (
            /* Scenario Selection */
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Select Emergency Scenario</h3>
                <p className="text-gray-600">Choose a scenario to see how AI responds with optimized scheduling</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {scenarios.map((scenario, index) => {
                  const Icon = scenario.icon;
                  return (
                    <div
                      key={scenario.id}
                      className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-purple-300 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105 animate-slide-up"
                      style={{ animationDelay: `${index * 200}ms` }}
                      onClick={() => runSimulation(scenario.id)}
                    >
                      <div className={`w-16 h-16 bg-gradient-to-r ${scenario.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">{scenario.title}</h4>
                      <p className="text-gray-600 text-sm mb-3">{scenario.description}</p>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-700 font-medium">Expected Impact:</p>
                        <p className="text-xs text-gray-600">{scenario.impact}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : isSimulating ? (
            /* Simulation Loading */
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Zap className="w-12 h-12 text-white animate-spin" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">AI Processing Scenario...</h3>
              <p className="text-gray-600 mb-6">Analyzing impact and generating optimal response</p>
              
              <div className="max-w-md mx-auto">
                <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full animate-shimmer"></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Analyzing patterns...</span>
                  <span>Optimizing routes...</span>
                  <span>Generating response...</span>
                </div>
              </div>
            </div>
          ) : (
            /* Simulation Results */
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-gray-800">{simulationResults?.title}</h3>
                <button
                  onClick={() => {
                    setSelectedScenario('');
                    setSimulationResults(null);
                  }}
                  className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:from-gray-200 hover:to-gray-300 transition-all duration-200"
                >
                  Try Another Scenario
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* AI Response Actions */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Zap className="w-5 h-5 text-blue-600 mr-2" />
                    AI Response Actions
                  </h4>
                  <div className="space-y-3">
                    {simulationResults?.changes.map((change: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-start space-x-3 animate-slide-up"
                        style={{ animationDelay: `${index * 200}ms` }}
                      >
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white text-xs font-bold">{index + 1}</span>
                        </div>
                        <p className="text-gray-700 text-sm">{change}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Updated Metrics */}
                <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <TrendingUp className="w-5 h-5 text-emerald-600 mr-2" />
                    Performance Metrics
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(simulationResults?.metrics || {}).map(([key, value], index) => (
                      <div
                        key={key}
                        className="text-center animate-slide-up"
                        style={{ animationDelay: `${index * 150}ms` }}
                      >
                        <div className="text-2xl font-bold text-emerald-600">{value}%</div>
                        <div className="text-xs text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Train Rerouting Visualization */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <MapPin className="w-5 h-5 text-purple-600 mr-2" />
                  Intelligent Rerouting
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {simulationResults?.rerouting.map((route: any, index: number) => (
                    <div
                      key={index}
                      className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200 animate-slide-up"
                      style={{ animationDelay: `${index * 300}ms` }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-800">{route.from}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-0.5 bg-purple-400"></div>
                          <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                        </div>
                        <span className="text-sm font-medium text-gray-800">{route.to}</span>
                      </div>
                      <p className="text-xs text-gray-600">{route.reason}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Animated Train Movement */}
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 border border-gray-200">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Clock className="w-5 h-5 text-blue-600 mr-2" />
                  Live Train Deployment
                </h4>
                <div className="relative h-32 bg-white rounded-lg overflow-hidden border">
                  {/* Track */}
                  <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-400 transform -translate-y-1/2"></div>
                  
                  {/* Animated Trains */}
                  {animatedTrains.map((trainId, index) => (
                    <div
                      key={trainId}
                      className="absolute top-1/2 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform -translate-y-1/2 animate-bounce shadow-lg"
                      style={{
                        left: `${(index * 4) % 90}%`,
                        animationDelay: `${index * 200}ms`,
                        animationDuration: '2s'
                      }}
                    >
                      <div className="w-full h-full bg-white rounded-full scale-50"></div>
                    </div>
                  ))}
                  
                  {/* Stations */}
                  {['Aluva', 'Edapally', 'Kaloor', 'M.G. Road', 'Town Hall'].map((station, index) => (
                    <div
                      key={station}
                      className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2"
                      style={{ left: `${20 + index * 15}%` }}
                    >
                      <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                      <div className="text-xs text-gray-600 mt-2 whitespace-nowrap">{station}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WhatIfSimulator;