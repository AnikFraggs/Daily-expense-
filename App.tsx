import React, { useEffect, useState } from 'react';
import { DailyLog } from './types';
import { getStoredLogs, getTodayLog, saveLog } from './services/storageService';
import DailyLogger from './components/DailyLogger';
import ExpenseCharts from './components/ExpenseCharts';
import AIInsights from './components/AIInsights';
import { LayoutDashboard, PenLine, Settings } from 'lucide-react';

const App: React.FC = () => {
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [currentLog, setCurrentLog] = useState<DailyLog | null>(null);
  const [view, setView] = useState<'dashboard' | 'logger'>('dashboard');

  useEffect(() => {
    // Initialize data
    const storedLogs = getStoredLogs();
    const today = getTodayLog();
    
    setLogs(storedLogs);
    setCurrentLog(today);
  }, []);

  const handleSaveLog = (updatedLog: DailyLog) => {
    saveLog(updatedLog);
    setCurrentLog(updatedLog);
    
    // Refresh all logs to update charts immediately
    setLogs(getStoredLogs());
  };

  if (!currentLog) return <div className="p-10 text-center">Loading LifeSync...</div>;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold">L</div>
              <span className="font-bold text-xl tracking-tight text-slate-900">LifeSync Tracker</span>
            </div>
            <div className="flex items-center space-x-4">
               <button 
                onClick={() => setView('dashboard')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition ${view === 'dashboard' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
               >
                 <LayoutDashboard className="w-4 h-4" />
                 Dashboard
               </button>
               <button 
                onClick={() => setView('logger')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition ${view === 'logger' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
               >
                 <PenLine className="w-4 h-4" />
                 Log Today
               </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {view === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Your Wellness Dashboard</h1>
                <p className="text-slate-500">Track your finances and sleep to improve your life.</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-slate-400">Current Balance (Today)</p>
                <p className="text-2xl font-bold text-slate-900">
                  ${currentLog.expenses.reduce((acc, curr) => acc + curr.amount, 0).toFixed(2)}
                </p>
              </div>
            </div>

            {/* Charts Section */}
            <ExpenseCharts logs={logs} />

            {/* AI Section */}
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-4">AI Recommendations</h2>
              <AIInsights logs={logs} />
            </div>
          </div>
        )}

        {view === 'logger' && (
          <div className="max-w-3xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
             <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Daily Log: {currentLog.date}</h1>
                <p className="text-slate-500">Record your wake up time, expenses, and sleep time.</p>
              </div>
             <DailyLogger currentLog={currentLog} onSave={handleSaveLog} />
          </div>
        )}

      </main>
    </div>
  );
};

export default App;
