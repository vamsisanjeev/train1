export interface ScheduleData {
  trainSchedule: { [hour: string]: number };
  passengerDemand: { [station: string]: number };
  metrics: {
    energySavings: number;
    passengerSatisfaction: number;
    costSavings: number;
    systemEfficiency: number;
    peakPerformance: number;
    onTimeRate: number;
  };
  alerts: Array<{
    id: string;
    type: 'success' | 'warning' | 'error' | 'info';
    title: string;
    message: string;
    time: string;
    icon?: string;
  }>;
}

export const normalData: ScheduleData = {
  trainSchedule: {
    '6AM': 6,
    '7AM': 10,
    '8AM': 15,
    '9AM': 18,
    '10AM': 12,
    '11AM': 8,
    '12PM': 10,
    '1PM': 14
  },
  passengerDemand: {
    'Aluva': 1200,
    'Puzhuthivakkam': 800,
    'Kalamassery': 1500,
    'Edapally': 1800,
    'Kaloor': 2200,
    'Lissie': 950,
    'M.G. Road': 1400,
    'Town Hall': 1100
  },
  metrics: {
    energySavings: 18,
    passengerSatisfaction: 85,
    costSavings: 2.3,
    systemEfficiency: 78,
    peakPerformance: 82,
    onTimeRate: 94
  },
  alerts: [
    {
      id: '1',
      type: 'warning',
      title: 'High Passenger Load',
      message: 'Edapally station experiencing 120% capacity during peak hours',
      time: '2 minutes ago',
      icon: 'users'
    },
    {
      id: '2',
      type: 'success',
      title: 'Schedule Optimized',
      message: 'Morning rush hour schedule adjusted for better flow',
      time: '15 minutes ago',
      icon: 'clock'
    },
    {
      id: '3',
      type: 'info',
      title: 'Maintenance Scheduled',
      message: 'Track maintenance at Kaloor station scheduled for 2 AM',
      time: '1 hour ago',
      icon: 'train'
    }
  ]
};

export const simulationData: ScheduleData = {
  trainSchedule: {
    '6AM': 8,
    '7AM': 13,
    '8AM': 20,
    '9AM': 22,
    '10AM': 16,
    '11AM': 11,
    '12PM': 13,
    '1PM': 18
  },
  passengerDemand: {
    'Aluva': 1350,
    'Puzhuthivakkam': 920,
    'Kalamassery': 1650,
    'Edapally': 1950,
    'Kaloor': 2400,
    'Lissie': 1080,
    'M.G. Road': 1580,
    'Town Hall': 1250
  },
  metrics: {
    energySavings: 24,
    passengerSatisfaction: 91,
    costSavings: 3.1,
    systemEfficiency: 89,
    peakPerformance: 94,
    onTimeRate: 97
  },
  alerts: [
    {
      id: 'sim-2',
      type: 'success',
      title: 'Optimal Route Found',
      message: 'AI identified 18% faster route for train T-204',
      time: 'Just now',
      icon: 'zap'
    },
    {
      id: 'sim-3',
      type: 'info',
      title: 'Predictive Analysis Complete',
      message: 'Next 4 hours optimized based on historical patterns',
      time: '1 minute ago',
      icon: 'clock'
    }
  ]
};

export const festivalData: ScheduleData = {
  trainSchedule: {
    '6AM': 8,
    '7AM': 12,
    '8AM': 18,
    '9AM': 20,
    '10AM': 15,
    '11AM': 10,
    '12PM': 12,
    '1PM': 16
  },
  passengerDemand: {
    'Aluva': 1800,
    'Puzhuthivakkam': 1200,
    'Kalamassery': 2100,
    'Edapally': 2500,
    'Kaloor': 2800,
    'Lissie': 1450,
    'M.G. Road': 2200,
    'Town Hall': 1750
  },
  metrics: {
    energySavings: 16,
    passengerSatisfaction: 88,
    costSavings: 1.8,
    systemEfficiency: 85,
    peakPerformance: 91,
    onTimeRate: 96
  },
  alerts: [
    {
      id: 'fest-1',
      type: 'warning',
      title: 'Festival Rush Alert',
      message: 'All stations showing 150% normal capacity. Extra trains deployed.',
      time: 'Now',
      icon: 'users'
    },
    {
      id: 'fest-2',
      type: 'info',
      title: 'Special Service Active',
      message: 'Extended service hours until 12 AM for festival celebrations',
      time: '5 minutes ago',
      icon: 'sparkles'
    },
    {
      id: 'fest-3',
      type: 'success',
      title: 'Crowd Management',
      message: 'Successfully managed Onam rush with minimal delays',
      time: '10 minutes ago',
      icon: 'clock'
    }
  ]
};