import React, { useState } from 'react';
import { DailyLog, Expense } from '../types';
import { Plus, Trash2, Moon, Sun, DollarSign, Clock } from 'lucide-react';

interface DailyLoggerProps {
  currentLog: DailyLog;
  onSave: (log: DailyLog) => void;
}

const DailyLogger: React.FC<DailyLoggerProps> = ({ currentLog, onSave }) => {
  const [log, setLog] = useState<DailyLog>(currentLog);
  const [expenseForm, setExpenseForm] = useState<{ amount: string, desc: string, time: string }>({
    amount: '',
    desc: '',
    time: new Date().toTimeString().substring(0, 5)
  });

  const handleWakeUpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLog = { ...log, wakeUpTime: e.target.value };
    setLog(newLog);
    onSave(newLog);
  };

  const handleSleepTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLog = { ...log, sleepTime: e.target.value };
    setLog(newLog);
    onSave(newLog);
  };

  const addExpense = () => {
    if (!expenseForm.amount || !expenseForm.desc || !expenseForm.time) return;
    
    // Word limit validation
    const wordCount = expenseForm.desc.trim().split(/\s+/).length;
    if (wordCount > 20) {
      alert("Description must be 20 words or less.");
      return;
    }

    const newExpense: Expense = {
      id: Date.now().toString(),
      amount: parseFloat(expenseForm.amount),
      description: expenseForm.desc,
      timestamp: `${log.date}T${expenseForm.time}`
    };

    const newLog = {
      ...log,
      expenses: [...log.expenses, newExpense]
    };
    
    setLog(newLog);
    onSave(newLog);
    setExpenseForm({ amount: '', desc: '', time: new Date().toTimeString().substring(0, 5) });
  };

  const removeExpense = (id: string) => {
    const newLog = {
      ...log,
      expenses: log.expenses.filter(e => e.id !== id)
    };
    setLog(newLog);
    onSave(newLog);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Sun className="w-5 h-5 text-orange-500" />
          Morning Routine
        </h2>
        <div className="flex flex-col sm:flex-row gap-4">
           <div className="flex-1">
             <label className="block text-sm font-medium text-slate-600 mb-1">Date</label>
             <input 
              type="date" 
              value={log.date} 
              disabled 
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 cursor-not-allowed"
            />
           </div>
           <div className="flex-1">
             <label className="block text-sm font-medium text-slate-600 mb-1">Wake Up Time</label>
             <input 
              type="time" 
              value={log.wakeUpTime} 
              onChange={handleWakeUpChange}
              className="w-full p-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
           </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-green-500" />
          Daily Expenses
        </h2>
        
        {/* Expense Input */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6 items-end bg-slate-50 p-4 rounded-lg">
          <div className="md:col-span-3">
            <label className="block text-xs font-medium text-slate-500 mb-1">Time</label>
            <input 
              type="time" 
              value={expenseForm.time}
              onChange={(e) => setExpenseForm({...expenseForm, time: e.target.value})}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
            />
          </div>
          <div className="md:col-span-3">
             <label className="block text-xs font-medium text-slate-500 mb-1">Amount ($)</label>
             <input 
              type="number" 
              placeholder="0.00"
              value={expenseForm.amount}
              onChange={(e) => setExpenseForm({...expenseForm, amount: e.target.value})}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
            />
          </div>
          <div className="md:col-span-5">
            <label className="block text-xs font-medium text-slate-500 mb-1">Description (Max 20 words)</label>
            <input 
              type="text" 
              placeholder="Coffee with friends..."
              value={expenseForm.desc}
              onChange={(e) => setExpenseForm({...expenseForm, desc: e.target.value})}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
            />
            <div className="text-right mt-1">
                <span className={`text-[10px] ${expenseForm.desc.trim().split(/\s+/).length > 20 ? 'text-red-500' : 'text-slate-400'}`}>
                  {expenseForm.desc ? expenseForm.desc.trim().split(/\s+/).length : 0}/20 words
                </span>
            </div>
          </div>
          <div className="md:col-span-1">
            <button 
              onClick={addExpense}
              className="w-full p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition flex justify-center items-center"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Expense List */}
        <div className="space-y-3">
          {log.expenses.length === 0 && (
            <p className="text-slate-400 text-center py-4 text-sm">No expenses logged yet today.</p>
          )}
          {log.expenses.map((exp) => (
            <div key={exp.id} className="flex justify-between items-center p-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition rounded-md">
              <div className="flex items-center gap-4">
                <div className="flex items-center text-slate-400 text-xs gap-1">
                  <Clock className="w-3 h-3" />
                  {exp.timestamp.split('T')[1].substring(0, 5)}
                </div>
                <span className="text-slate-700 font-medium text-sm">{exp.description}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-slate-900 font-semibold">${exp.amount.toFixed(2)}</span>
                <button onClick={() => removeExpense(exp.id)} className="text-red-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Moon className="w-5 h-5 text-indigo-500" />
          End of Day
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
           <div className="flex-1 w-full">
             <label className="block text-sm font-medium text-slate-600 mb-1">Sleep Time</label>
             <input 
              type="time" 
              value={log.sleepTime || ''} 
              onChange={handleSleepTimeChange}
              className="w-full p-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
           </div>
           <div className="flex-1 w-full text-sm text-slate-500">
              {log.sleepTime ? "Good night! Don't forget to check your insights." : "Enter sleep time when you are ready to rest."}
           </div>
        </div>
      </div>
    </div>
  );
};

export default DailyLogger;
