export interface ChampionStats {
  winRate: number;
  pickRate: number;
  banRate: number;
  tier: 'S+' | 'S' | 'A' | 'B' | 'C' | 'D';
  recommendedItems: string[]; // Item IDs
}

export const mockChampionStats: Record<string, ChampionStats> = {
  'Aatrox': { winRate: 50.2, pickRate: 7.5, banRate: 12.1, tier: 'A', recommendedItems: ['6631', '3053', '3111', '3071'] },
  'Ahri': { winRate: 51.8, pickRate: 10.1, banRate: 5.4, tier: 'S', recommendedItems: ['6655', '3157', '3020', '3135'] },
  'Akali': { winRate: 48.9, pickRate: 9.3, banRate: 20.1, tier: 'B', recommendedItems: ['3152', '3135', '3157', '3020'] },
};

export function getMockStats(id: string): ChampionStats {
  return mockChampionStats[id] || {
    winRate: 50.0,
    pickRate: 5.0,
    banRate: 5.0,
    tier: 'B',
    recommendedItems: ['3089', '3157', '3020']
  };
}
