export interface Expense {
  id: string;
  amount: number;
  description: string;
  timestamp: string; // ISO string representing time of purchase
}

export interface DailyLog {
  id: string; // YYYY-MM-DD
  date: string;
  wakeUpTime: string; // ISO string or Time string (HH:mm)
  sleepTime: string | null; // ISO string or Time string (HH:mm), null if day not ended
  expenses: Expense[];
}

export interface ChartDataPoint {
  date: string;
  amount: number;
  avg: number;
}

export interface PieDataPoint {
  name: string;
  value: number;
}
