import { useState, useCallback } from 'react';
import { normalData, simulationData, festivalData, ScheduleData } from '../data/scheduleData';

export const useScheduleData = () => {
  const [mode, setMode] = useState<'normal' | 'simulation' | 'festival'>('normal');
  const [scheduleData, setScheduleData] = useState<ScheduleData>(normalData);

  const updateMode = useCallback((newMode: 'normal' | 'simulation' | 'festival') => {
    setMode(newMode);
    
    switch (newMode) {
      case 'simulation':
        setScheduleData(simulationData);
        break;
      case 'festival':
        setScheduleData(festivalData);
        break;
      default:
        setScheduleData(normalData);
    }
  }, []);

  const refreshData = useCallback(() => {
    // Simulate data refresh by updating the current mode's data
    switch (mode) {
      case 'simulation':
        setScheduleData({ ...simulationData });
        break;
      case 'festival':
        setScheduleData({ ...festivalData });
        break;
      default:
        setScheduleData({ ...normalData });
    }
  }, [mode]);

  return {
    mode,
    scheduleData,
    updateMode,
    refreshData
  };
};