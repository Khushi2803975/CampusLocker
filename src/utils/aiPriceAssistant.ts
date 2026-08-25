export interface ValuationResult {
  recommendedPrice: number;
  priceRange: { min: number; max: number };
  conditionScore: number;
  reasoning: string[];
  tips: string;
  demandLevel: 'Very High' | 'High' | 'Moderate' | 'Seasonal';
}

export function evaluateItemPrice(
  originalPrice: number,
  condition: 'New' | 'Good' | 'Fair' | 'Like New',
  category: 're-use' | 're-ad' | 're-cruit' | 're-fund',
  isRarelyUsed: boolean,
  urgency: 'high' | 'medium' | 'low'
): ValuationResult {
  if (category === 're-cruit') {
    return {
      recommendedPrice: 0,
      priceRange: { min: 0, max: 0 },
      conditionScore: 100,
      reasoning: [
        'RE-cruit posts for teammate recruitment and project collaboration are 100% free on campus.',
        'Focus on clear skill requirements and meeting times to attract the right partners quickly.',
      ],
      tips: 'List key technologies (e.g. React, Python) and the hackathon track.',
      demandLevel: 'Very High',
    };
  }

  if (category === 're-ad') {
    // If it's study notes or formula sheets, notes are free
    return {
      recommendedPrice: 0,
      priceRange: { min: 0, max: Math.min(originalPrice * 0.4, 250) },
      conditionScore: 90,
      reasoning: [
        'RExchange policy: Study notes and PDFs are completely FREE (₹0) for students.',
        'You will earn +10 Campus Karma Trust Points automatically upon publishing!',
        'Printed textbooks can still have a modest price (usually 30-40% of MRP).',
      ],
      tips: 'Sharing free notes boosts your campus trust score and helper badge status.',
      demandLevel: 'Very High',
    };
  }

  // Base depreciation percentage based on condition
  let multiplier = 0.5; // default 50%
  let conditionScore = 75;

  switch (condition) {
    case 'New':
    case 'Like New':
      multiplier = isRarelyUsed ? 0.75 : 0.68;
      conditionScore = 95;
      break;
    case 'Good':
      multiplier = 0.52;
      conditionScore = 80;
      break;
    case 'Fair':
      multiplier = 0.35;
      conditionScore = 60;
      break;
  }

  if (category === 're-fund') {
    // Event tickets depend on urgency
    multiplier = urgency === 'high' ? 0.6 : 0.85;
    conditionScore = 90;
  }

  if (urgency === 'high') {
    multiplier *= 0.85; // Faster sale
  }

  const calculatedPrice = Math.round((originalPrice * multiplier) / 10) * 10;
  const minPrice = Math.max(50, Math.round((calculatedPrice * 0.85) / 10) * 10);
  const maxPrice = Math.round((calculatedPrice * 1.15) / 10) * 10;

  const reasoning: string[] = [];
  if (isRarelyUsed) {
    reasoning.push('Item highlighted as Rarely Used: captures premium 15-20% campus retention value.');
  }
  reasoning.push(`Condition rating of ${conditionScore}/100 applies standard campus depreciation benchmark.`);
  if (category === 're-fund') {
    reasoning.push('Last-minute event passes sell 3x faster when priced 20-30% below original ticketing box office.');
  } else {
    reasoning.push(`Current peer market rate on campus averages ₹${minPrice} - ₹${maxPrice}.`);
  }

  return {
    recommendedPrice: Math.max(0, calculatedPrice),
    priceRange: { min: minPrice, max: maxPrice },
    conditionScore,
    reasoning,
    tips: 'Sellers who schedule safe handoffs at Library or TP1 sell 40% faster.',
    demandLevel: category === 're-use' ? 'High' : 'Moderate',
  };
}
