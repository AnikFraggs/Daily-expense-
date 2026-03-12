import React, { useState } from 'react';
import { DailyLog } from '../types';
import { generateFinancialAdvice, generateSleepAdvice } from '../services/geminiService';
import { BrainCircuit, Sparkles, Activity } from 'lucide-react';

interface AIInsightsProps {
  logs: DailyLog[];
}

const AIInsights: React.FC<AIInsightsProps> = ({ logs }) => {
  const [financialAdvice, setFinancialAdvice] = useState<string>("");
  const [sleepAdvice, setSleepAdvice] = useState<string>("");
  const [loadingFinance, setLoadingFinance] = useState(false);
  const [loadingSleep, setLoadingSleep] = useState(false);

  const handleGetFinanceAdvice = async () => {
    setLoadingFinance(true);
    const advice = await generateFinancialAdvice(logs);
    setFinancialAdvice(advice);
    setLoadingFinance(false);
  };

  const handleGetSleepAdvice = async () => {
    setLoadingSleep(true);
    const advice = await generateSleepAdvice(logs);
    setSleepAdvice(advice);
    setLoadingSleep(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* Financial Prediction Card */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border border-emerald-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Activity className="w-24 h-24 text-emerald-600" />
        </div>
        
        <h3 className="text-lg font-bold text-emerald-900 mb-2 flex items-center gap-2">
          <BrainCircuit className="w-5 h-5" />
          Cost-Saving Prediction
        </h3>
        <p className="text-sm text-emerald-700 mb-4">
          Using our "Healthcare for Finance" algorithm to detect saving opportunities.
        </p>

        <div className="min-h-[120px]">
          {loadingFinance ? (
            <div className="flex items-center justify-center h-full text-emerald-600 animate-pulse text-sm">
              Analyzing spending patterns...
            </div>
          ) : financialAdvice ? (
            <div className="prose prose-sm text-emerald-800 bg-white/50 p-3 rounded-lg border border-emerald-100/50">
              {financialAdvice}
            </div>
          ) : (
            <button 
              onClick={handleGetFinanceAdvice}
              className="w-full py-3 bg-white border border-emerald-200 text-emerald-700 font-medium rounded-lg hover:bg-emerald-100 transition shadow-sm"
            >
              Analyze & Predict Savings
            </button>
          )}
        </div>
      </div>

      {/* Sleep Cycle Card */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles className="w-24 h-24 text-indigo-600" />
        </div>

        <h3 className="text-lg font-bold text-indigo-900 mb-2 flex items-center gap-2">
          <BrainCircuit className="w-5 h-5" />
          Sleep Cycle Analysis
        </h3>
        <p className="text-sm text-indigo-700 mb-4">
          AI-driven insights on your circadian rhythm based on your log data.
        </p>

        <div className="min-h-[120px]">
          {loadingSleep ? (
            <div className="flex items-center justify-center h-full text-indigo-600 animate-pulse text-sm">
              Calculating sleep cycles...
            </div>
          ) : sleepAdvice ? (
            <div className="prose prose-sm text-indigo-800 bg-white/50 p-3 rounded-lg border border-indigo-100/50">
              {sleepAdvice}
            </div>
          ) : (
             <button 
              onClick={handleGetSleepAdvice}
              className="w-full py-3 bg-white border border-indigo-200 text-indigo-700 font-medium rounded-lg hover:bg-indigo-100 transition shadow-sm"
            >
              Analyze Sleep Quality
            </button>
          )}
        </div>
      </div>

    </div>
  );
};

export default AIInsights;
