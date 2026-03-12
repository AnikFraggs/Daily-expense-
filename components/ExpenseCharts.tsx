import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { DailyLog } from '../types';
import { calculateAverageSpend } from '../services/storageService';

interface ExpenseChartsProps {
  logs: DailyLog[];
}

const COLORS = ['#0ea5e9', '#22c55e', '#eab308', '#f97316', '#ef4444', '#8b5cf6'];

const ExpenseCharts: React.FC<ExpenseChartsProps> = ({ logs }) => {
  
  const lineData = useMemo(() => {
    const globalAvg = calculateAverageSpend();
    // Sort logs by date to ensure line chart is chronological
    const sortedLogs = [...logs].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    return sortedLogs.map(log => {
      const dailyTotal = log.expenses.reduce((sum, exp) => sum + exp.amount, 0);
      return {
        date: log.date.substring(5), // Show MM-DD
        amount: dailyTotal,
        avg: globalAvg
      };
    });
  }, [logs]);

  const pieData = useMemo(() => {
    const categoryMap: Record<string, number> = {};
    
    logs.forEach(log => {
      log.expenses.forEach(exp => {
        // Grouping by description keywords as a heuristic since we don't have categories
        let key = "Other";
        const desc = exp.description.toLowerCase();
        if (desc.includes('food') || desc.includes('lunch') || desc.includes('dinner') || desc.includes('coffee')) key = "Food & Drink";
        else if (desc.includes('transport') || desc.includes('gas') || desc.includes('uber') || desc.includes('bus')) key = "Transport";
        else if (desc.includes('shop') || desc.includes('cloth') || desc.includes('buy')) key = "Shopping";
        else if (desc.includes('bill') || desc.includes('rent') || desc.includes('util')) key = "Bills";
        else key = exp.description.substring(0, 15); // Fallback to description snippet

        categoryMap[key] = (categoryMap[key] || 0) + exp.amount;
      });
    });

    return Object.entries(categoryMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6); // Top 6 categories
  }, [logs]);

  if (logs.length === 0) {
    return <div className="text-center text-gray-500 py-10">Not enough data to display charts.</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Spend vs Avg Trend */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Daily Spend vs Average</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(val) => `$${val}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend />
              <Line type="monotone" dataKey="amount" name="Daily Spend" stroke="#0ea5e9" strokeWidth={2} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="avg" name="Avg Baseline" stroke="#94a3b8" strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Expense Distribution */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Expense Breakdown</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Legend layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ExpenseCharts;
