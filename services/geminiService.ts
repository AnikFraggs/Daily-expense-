import { GoogleGenAI } from "@google/genai";
import { DailyLog } from "../types";

// Helper to get the API key safely
const getApiKey = (): string | undefined => {
  // In a real production app, this would be handled via backend proxy or strictly env vars.
  // We assume process.env.API_KEY is available as per instructions.
  return process.env.API_KEY;
};

export const generateFinancialAdvice = async (logs: DailyLog[]): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) return "API Key not configured.";

  const ai = new GoogleGenAI({ apiKey });
  
  // Format data for the prompt
  const recentLogs = logs.slice(-5); // Last 5 days
  const expenseSummary = recentLogs.map(log => {
    return `Date: ${log.date}. Expenses: ${log.expenses.map(e => `${e.description} ($${e.amount})`).join(', ')}`;
  }).join('\n');

  const prompt = `
    You are a financial wellness expert acting as a feature in a healthcare app.
    Here is a user's recent expense history:
    
    ${expenseSummary}

    Task:
    1. Identify spending patterns.
    2. Predict a cost-effective way to save money based on these specific habits.
    3. Suggest one concrete 'financial health' improvement.
    
    Keep the answer concise (under 150 words) and encouraging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Could not generate advice.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to connect to AI service for financial advice.";
  }
};

export const generateSleepAdvice = async (logs: DailyLog[]): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) return "API Key not configured.";

  const ai = new GoogleGenAI({ apiKey });

  // Format data for the prompt
  const recentLogs = logs.slice(-7); // Last 7 days
  const sleepSummary = recentLogs.map(log => {
    return `Date: ${log.date}. Wake Up: ${log.wakeUpTime || 'N/A'}. Sleep Time: ${log.sleepTime || 'N/A'}`;
  }).join('\n');

  const prompt = `
    You are a sleep health specialist. 
    Here is a user's recent wake-up and sleep schedule:
    
    ${sleepSummary}

    Task:
    1. Analyze the sleep cycles (consistency, duration).
    2. Suggest specific improvements for better sleep hygiene.
    
    Keep the answer concise (under 150 words) and scientific yet accessible.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Could not generate advice.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to connect to AI service for sleep advice.";
  }
};
