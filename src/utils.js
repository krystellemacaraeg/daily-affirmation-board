// Get today's date as a number (YYYYMMDD format)
// Example: January 31, 2026 → 20260131
export function getDateSeed() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const day = String(today.getDate()).padStart(2, '0');
  
  return parseInt(year + month + day);
}

// Simple seeded random number generator
// Same seed always produces the same sequence of "random" numbers
function seededRandom(seed) {
  let value = seed;
  return function() {
    // Simple but effective pseudo-random algorithm
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

// Shuffle an array based on a seed (date)
// Same seed = same shuffle order
export function shuffleWithSeed(array, seed) {
  const random = seededRandom(seed);
  const shuffled = [...array]; // Create a copy (do not modify original)
  
  // Fisher-Yates shuffle algorithm with seeded random
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    // Swap elements
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
}

// Get daily affirmations (changes each day)
export function getDailyAffirmations(allAffirmations, count = 8) {
  const seed = getDateSeed();
  const shuffled = shuffleWithSeed(allAffirmations, seed);
  return shuffled.slice(0, count); // Return first 'count' items
}