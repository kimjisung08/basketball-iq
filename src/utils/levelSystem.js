export function calculateLevel(exp) {
  return Math.floor(exp / 100) + 1;
}

export function getCurrentLevelXP(exp) {
  return exp % 100;
}