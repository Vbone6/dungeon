export function calculateUsefulness(winRate: number, tier: string): number {
  const tierValues: Record<string, number> = {
    'S+': 100,
    'S': 90,
    'A': 80,
    'B': 70,
    'C': 60,
    'D': 50,
  };

  const tierScore = tierValues[tier] || 70;
  // Usefulness is a mix of winrate and tier
  // (winRate - 50) * 10 + tierScore
  const score = ((winRate - 50) * 5) + (tierScore / 2);
  return Math.min(100, Math.max(0, Math.round(score)));
}
