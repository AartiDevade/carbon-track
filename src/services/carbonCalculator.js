// Carbon footprint calculation service
// Emission factors in kg CO2 per unit

export const EMISSION_FACTORS = {
  travel: {
    car: 0.21,          // kg CO2 per km
    bus: 0.089,         // kg CO2 per km
    train: 0.041,       // kg CO2 per km
    flight: 0.255,      // kg CO2 per km
    motorcycle: 0.114,  // kg CO2 per km
    bicycle: 0,
    walking: 0,
  },
  electricity: {
    kwh: 0.233,         // kg CO2 per kWh (India average)
  },
  food: {
    beef: 27.0,         // kg CO2 per kg
    pork: 12.1,
    chicken: 6.9,
    fish: 6.1,
    eggs: 4.8,
    dairy: 3.2,
    vegetables: 2.0,
    grains: 1.4,
    vegan: 0.9,
  },
  shopping: {
    clothes: 10.0,      // kg CO2 per item
    electronics: 70.0, // kg CO2 per item
    furniture: 50.0,
    general: 5.0,
  },
};

// Calculate emissions from an activity
export const calculateEmission = (category, type, amount) => {
  const factor = EMISSION_FACTORS[category]?.[type] || 0;
  return parseFloat((factor * amount).toFixed(2));
};

// Get total from a list of activities
export const getTotalEmissions = (activities) => {
  return activities.reduce((total, act) => total + (act.emission || 0), 0);
};

// Mock monthly data generator
export const generateMockMonthlyData = () => {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return months.map((month, i) => ({
    month,
    travel: Math.floor(Math.random() * 150 + 50),
    electricity: Math.floor(Math.random() * 100 + 40),
    food: Math.floor(Math.random() * 80 + 30),
    shopping: Math.floor(Math.random() * 60 + 20),
  }));
};
