import Image from 'next/image';
import Link from 'next/link';
import { getChampionDetail, getLatestVersion, getItems } from '@/lib/riot';
import { getMockStats } from '@/lib/mockData';
import { calculateUsefulness } from '@/lib/metrics';
import BuildCreator from '@/components/BuildCreator';

export default async function ChampionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const champion = await getChampionDetail(id);
  const version = await getLatestVersion();
  const items = await getItems();
  const stats = getMockStats(id);
  const usefulness = calculateUsefulness(stats.winRate, stats.tier);

  const splashUrl = `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${id}_0.jpg`;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <Image
          src={splashUrl}
          alt={champion.name}
          fill
          className="object-cover opacity-40 scale-105 blur-sm"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#010a13] via-[#010a13]/60 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end max-w-7xl mx-auto px-6 pb-20">
          <Link href="/" className="flex items-center gap-2 text-gold-400 hover:text-gold-300 text-xs font-bold uppercase tracking-widest mb-6 transition-colors">
            ← Back to Champions
          </Link>
          <h2 className="text-xl font-black uppercase italic text-gold-500 tracking-tighter mb-2">{champion.title}</h2>
          <h1 className="text-8xl font-black uppercase italic text-white tracking-tighter mb-6">{champion.name}</h1>
          <div className="flex gap-4">
            {champion.tags.map((tag: string) => (
              <span key={tag} className="px-4 py-1 border border-gold-500/30 text-gold-400 text-[10px] font-bold uppercase tracking-widest rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 bg-black/40 backdrop-blur-md border border-gold-500/10 p-8 rounded-lg max-w-2xl">
            <div>
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest mb-1">Win Rate</p>
              <p className="text-2xl font-black text-white">{stats.winRate}%</p>
            </div>
            <div>
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest mb-1">Pick Rate</p>
              <p className="text-2xl font-black text-white">{stats.pickRate}%</p>
            </div>
            <div>
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest mb-1">Tier</p>
              <p className="text-2xl font-black text-gold-500">{stats.tier}</p>
            </div>
            <div>
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest mb-1">Usefulness</p>
              <p className="text-2xl font-black text-cyan-400">{usefulness}/100</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Strategic Value */}
          <section className="bg-grey-800 border border-gold-500/10 p-8 rounded-lg">
            <h3 className="text-xl font-black uppercase italic text-cyan-400 tracking-tight mb-6">Strategic Value</h3>
            <p className="text-zinc-300 leading-relaxed italic">
              {champion.name} is currently rated as <span className="text-white font-bold border-b border-gold-500">{usefulness > 70 ? 'Highly Effective' : usefulness > 50 ? 'Moderately Useful' : 'Situational'}</span>.
              This is based on a win rate of {stats.winRate}% and a meta tier of {stats.tier}.
            </p>
          </section>

          {/* Abilities */}
          <section className="space-y-8">
            <h3 className="text-3xl font-black uppercase italic text-white tracking-tighter border-l-4 border-gold-500 pl-4">Abilities</h3>
            <div className="space-y-6">
              {champion.spells.map((spell: { id: string; name: string; description: string; image: { full: string } }) => (
                <div key={spell.id} className="flex gap-6 p-6 bg-grey-800/50 border border-white/5 rounded-lg hover:bg-grey-800 transition-colors">
                  <div className="relative w-20 h-20 flex-shrink-0 border-2 border-gold-500/20">
                    <Image
                      src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/spell/${spell.image.full}`}
                      alt={spell.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-gold-400 font-bold uppercase tracking-widest mb-2">{spell.name}</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: spell.description }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Build Creator */}
          <BuildCreator
            championId={id}
            championName={champion.name}
            items={items}
            version={version}
          />
        </div>

        <div className="space-y-8">
          {/* Base Stats */}
          <section className="bg-grey-800 border border-gold-500/10 p-8 rounded-lg">
            <h3 className="text-xl font-black uppercase italic text-white tracking-tight mb-8 text-center border-b border-white/5 pb-4">Base Stats</h3>
            <div className="space-y-4">
              {Object.entries(champion.stats).slice(0, 8).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center text-xs uppercase tracking-widest">
                  <span className="text-zinc-500 font-bold">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <span className="text-gold-400 font-black">{String(value)}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Best Core Build */}
          <section className="bg-grey-800 border border-gold-500/10 p-8 rounded-lg">
            <h3 className="text-xl font-black uppercase italic text-gold-500 tracking-tight mb-6">Best Core Build</h3>
            <div className="grid grid-cols-2 gap-4">
              {stats.recommendedItems.map((itemId) => (
                <div key={itemId} className="flex flex-col items-center gap-2 p-4 bg-black/40 border border-white/5 rounded group hover:border-gold-500/30 transition-colors">
                  <div className="relative w-12 h-12 border border-gold-500/20">
                    <Image
                      src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${itemId}.png`}
                      alt="Item"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest truncate w-full text-center">
                    {items[itemId]?.name || 'Item'}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
