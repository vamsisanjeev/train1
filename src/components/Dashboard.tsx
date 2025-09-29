import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Header from './Header';
import TrainTimeline from './TrainTimeline';
import PassengerHeatmap from './PassengerHeatmap';
import MetroLineMap from './MetroLineMap';
import PassengerMobileApp from './PassengerMobileApp';
import MetricsCards from './MetricsCards';
import AlertsPanel from './AlertsPanel';
import ControlPanel from './ControlPanel';
import WhatIfSimulator from './WhatIfSimulator';
import AIComparison from './AIComparison';
import { useScheduleData } from '../hooks/useScheduleData';

const Dashboard: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { scheduleData, mode, updateMode, refreshData } = useScheduleData();
  const [showWhatIf, setShowWhatIf] = useState(false);
  const [showAIComparison, setShowAIComparison] = useState(false);

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 transition-all duration-1000 animate-fade-in">
      <Header />
      
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Control Panel */}
        <ControlPanel 
          mode={mode}
          updateMode={updateMode}
          refreshData={refreshData}
          onShowWhatIf={() => setShowWhatIf(true)}
          onShowAIComparison={() => setShowAIComparison(true)}
        />

        {/* Metrics Cards */}
        <MetricsCards data={scheduleData} mode={mode} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <TrainTimeline data={scheduleData} mode={mode} />
            <MetroLineMap data={scheduleData} mode={mode} />
            <PassengerHeatmap data={scheduleData} mode={mode} />
          </div>
          
          <div className="space-y-6">
            <AlertsPanel data={scheduleData} mode={mode} />
            <PassengerMobileApp />
          </div>
        </div>

        {/* What-If Simulator Modal */}
        {showWhatIf && (
          <WhatIfSimulator 
            onClose={() => setShowWhatIf(false)}
            currentData={scheduleData}
          />
        )}

        {/* AI Comparison Modal */}
        {showAIComparison && (
          <AIComparison 
            onClose={() => setShowAIComparison(false)}
            currentData={scheduleData}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;