import { DailyLog, Expense } from '../types';

const STORAGE_KEY = 'lifesync_data_v1';

// Helper to generate some dummy data for the "Previous Average Days" visualization
const generateDummyData = (): DailyLog[] => {
  const data: DailyLog[] = [];
  const today = new Date();
  
  for (let i = 6; i >= 1; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    
    // Random expenses
    const expenses: Expense[] = [
      { id: `dummy-${i}-1`, amount: Math.floor(Math.random() * 20) + 5, description: 'Coffee & Breakfast', timestamp: `${dateStr}T08:30:00` },
      { id: `dummy-${i}-2`, amount: Math.floor(Math.random() * 50) + 10, description: 'Lunch / Groceries', timestamp: `${dateStr}T13:00:00` },
      { id: `dummy-${i}-3`, amount: Math.floor(Math.random() * 30) + 5, description: 'Transport', timestamp: `${dateStr}T18:00:00` },
    ];

    data.push({
      id: dateStr,
      date: dateStr,
      wakeUpTime: '07:30',
      sleepTime: '23:00',
      expenses
    });
  }
  return data;
};

export const getStoredLogs = (): DailyLog[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with dummy data if empty to show functionality
  const initialData = generateDummyData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
  return initialData;
};

export const saveLog = (log: DailyLog): void => {
  const logs = getStoredLogs();
  const index = logs.findIndex(l => l.id === log.id);
  
  if (index >= 0) {
    logs[index] = log;
  } else {
    logs.push(log);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
};

export const getTodayLog = (): DailyLog => {
  const todayStr = new Date().toISOString().split('T')[0];
  const logs = getStoredLogs();
  const found = logs.find(l => l.id === todayStr);
  
  if (found) return found;

  return {
    id: todayStr,
    date: todayStr,
    wakeUpTime: '',
    sleepTime: null,
    expenses: []
  };
};

export const calculateAverageSpend = (): number => {
  const logs = getStoredLogs();
  if (logs.length === 0) return 0;
  
  const totalSpend = logs.reduce((acc, log) => {
    return acc + log.expenses.reduce((eAcc, exp) => eAcc + exp.amount, 0);
  }, 0);
  
  return parseFloat((totalSpend / logs.length).toFixed(2));
};
