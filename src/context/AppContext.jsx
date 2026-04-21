import { createContext, useContext, useState, useEffect } from 'react';
import { generateMockMonthlyData } from '../services/carbonCalculator';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

// Sample seed activities for demo
const SEED_ACTIVITIES = [
  { id: '1', category: 'travel', type: 'car', amount: 30, unit: 'km', emission: 6.3, date: '2026-04-20', label: 'Drive to office' },
  { id: '2', category: 'electricity', type: 'kwh', amount: 15, unit: 'kWh', emission: 3.5, date: '2026-04-20', label: 'Home electricity' },
  { id: '3', category: 'food', type: 'beef', amount: 0.5, unit: 'kg', emission: 13.5, date: '2026-04-19', label: 'BBQ dinner' },
  { id: '4', category: 'travel', type: 'bus', amount: 12, unit: 'km', emission: 1.07, date: '2026-04-18', label: 'Bus commute' },
  { id: '5', category: 'shopping', type: 'clothes', amount: 2, unit: 'items', emission: 20, date: '2026-04-17', label: 'New shirts' },
  { id: '6', category: 'food', type: 'chicken', amount: 1, unit: 'kg', emission: 6.9, date: '2026-04-17', label: 'Weekly groceries' },
  { id: '7', category: 'electricity', type: 'kwh', amount: 20, unit: 'kWh', emission: 4.66, date: '2026-04-16', label: 'AC usage' },
  { id: '8', category: 'travel', type: 'flight', amount: 500, unit: 'km', emission: 127.5, date: '2026-04-15', label: 'Weekend trip' },
];

export const AppProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(true);
  const [activities, setActivities] = useState(() => {
    try {
      const saved = localStorage.getItem('ct_activities');
      return saved ? JSON.parse(saved) : SEED_ACTIVITIES;
    } catch { return SEED_ACTIVITIES; }
  });
  const [credits, setCredits] = useState(() => {
    return parseInt(localStorage.getItem('ct_credits') || '150');
  });
  const [monthlyData] = useState(generateMockMonthlyData());

  // Persist activities and credits
  useEffect(() => {
    localStorage.setItem('ct_activities', JSON.stringify(activities));
  }, [activities]);
  useEffect(() => {
    localStorage.setItem('ct_credits', String(credits));
  }, [credits]);

  const totalEmissions = activities.reduce((s, a) => s + (a.emission || 0), 0);

  const addActivity = (activity) => {
    const newAct = { ...activity, id: Date.now().toString(), date: new Date().toISOString().split('T')[0] };
    setActivities(prev => [newAct, ...prev]);
    // Earn credits for logging
    setCredits(prev => prev + 5);
  };

  const deleteActivity = (id) => setActivities(prev => prev.filter(a => a.id !== id));

  const offsetCarbon = (kg) => {
    const cost = Math.ceil(kg * 2); // 2 credits per kg
    if (credits >= cost) {
      setCredits(prev => prev - cost);
      return true;
    }
    return false;
  };

  const earnCredits = (amount) => setCredits(prev => prev + amount);

  const categoryBreakdown = activities.reduce((acc, a) => {
    acc[a.category] = (acc[a.category] || 0) + (a.emission || 0);
    return acc;
  }, {});

  return (
    <AppContext.Provider value={{
      darkMode, setDarkMode,
      activities, addActivity, deleteActivity,
      credits, setCredits, offsetCarbon, earnCredits,
      totalEmissions, categoryBreakdown, monthlyData,
    }}>
      {children}
    </AppContext.Provider>
  );
};
