// AI-powered suggestions engine (rule-based with dynamic personalization)

const SUGGESTIONS_DB = {
  travel: [
    { tip: "Switch to public transport", saving: "20%", icon: "🚌", impact: "high", detail: "Taking the bus instead of driving can save up to 450kg CO₂ per year." },
    { tip: "Carpool with colleagues", saving: "15%", icon: "🚗", impact: "medium", detail: "Sharing rides cuts your travel emissions in half for those trips." },
    { tip: "Cycle for trips under 5km", saving: "12%", icon: "🚲", impact: "medium", detail: "Replacing short car trips with cycling saves ~110kg CO₂ annually." },
    { tip: "Work from home 2 days/week", saving: "18%", icon: "🏠", impact: "high", detail: "Reducing commute by 40% significantly lowers your transport footprint." },
    { tip: "Take the train over flights", saving: "85%", icon: "🚆", impact: "high", detail: "Trains emit 80-90% less CO₂ than domestic flights." },
  ],
  electricity: [
    { tip: "Switch to LED lighting", saving: "8%", icon: "💡", impact: "low", detail: "LEDs use 75% less energy and last 25x longer than incandescent bulbs." },
    { tip: "Use smart power strips", saving: "5%", icon: "🔌", impact: "low", detail: "Eliminating standby power can save up to 10% on electricity bills." },
    { tip: "Install solar panels", saving: "60%", icon: "☀️", impact: "high", detail: "Solar can offset most of your home electricity consumption." },
    { tip: "Set AC to 24°C or higher", saving: "10%", icon: "❄️", impact: "medium", detail: "Each degree lower in AC temperature uses ~6% more energy." },
    { tip: "Use energy-efficient appliances", saving: "15%", icon: "🏠", impact: "medium", detail: "5-star rated appliances use 30-50% less electricity than standard ones." },
  ],
  food: [
    { tip: "Reduce beef consumption", saving: "25%", icon: "🥦", impact: "high", detail: "Beef produces 27x more CO₂ than vegetables. Even one meatless day helps." },
    { tip: "Buy local seasonal produce", saving: "8%", icon: "🌱", impact: "medium", detail: "Local food travels less, reducing transportation emissions by up to 50%." },
    { tip: "Cut food waste in half", saving: "10%", icon: "♻️", impact: "medium", detail: "About 30% of food is wasted, generating massive methane emissions in landfills." },
    { tip: "Try plant-based meals 3x/week", saving: "20%", icon: "🥗", impact: "high", detail: "A plant-based diet can reduce food-related emissions by 50%." },
  ],
  shopping: [
    { tip: "Buy secondhand clothing", saving: "30%", icon: "👕", impact: "high", detail: "Fashion is responsible for 10% of global carbon emissions." },
    { tip: "Repair instead of replace", saving: "15%", icon: "🔧", impact: "medium", detail: "Manufacturing new products creates 3-30x more emissions than repairing." },
    { tip: "Choose minimal packaging", saving: "5%", icon: "📦", impact: "low", detail: "Packaging accounts for 5% of a product's total carbon footprint." },
  ],
};

// Get personalized suggestions based on user activity data
export const getAISuggestions = (activities = [], totalEmission = 0) => {
  const categoryCounts = {};
  activities.forEach(act => {
    categoryCounts[act.category] = (categoryCounts[act.category] || 0) + (act.emission || 0);
  });

  // Sort categories by emission (highest first)
  const sortedCategories = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([cat]) => cat);

  const suggestions = [];

  // Pull suggestions from highest-emitting categories first
  sortedCategories.forEach(cat => {
    if (SUGGESTIONS_DB[cat]) {
      const catSuggestions = SUGGESTIONS_DB[cat];
      const pick = catSuggestions[Math.floor(Math.random() * catSuggestions.length)];
      suggestions.push({ ...pick, category: cat });
    }
  });

  // Add general suggestions if fewer than 4
  const allCats = Object.keys(SUGGESTIONS_DB);
  while (suggestions.length < 4) {
    const cat = allCats[Math.floor(Math.random() * allCats.length)];
    const pool = SUGGESTIONS_DB[cat];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!suggestions.find(s => s.tip === pick.tip)) {
      suggestions.push({ ...pick, category: cat });
    }
  }

  return suggestions.slice(0, 6);
};

// Get all suggestions for a category
export const getSuggestionsByCategory = (category) => {
  return SUGGESTIONS_DB[category] || [];
};
