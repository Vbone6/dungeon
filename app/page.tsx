import { getChampions, getLatestVersion } from '@/lib/riot';
import ChampionList from '@/components/ChampionList';

export default async function Home() {
  const version = await getLatestVersion();
  const champions = await getChampions();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <header className="mb-12">
        <h1 className="text-6xl font-black uppercase italic tracking-tighter text-white mb-4 border-l-8 border-gold-500 pl-6">
          Champion <span className="text-gold-500">Database</span>
        </h1>
        <p className="text-zinc-400 max-w-2xl text-lg">
          Explore League of Legends champions, track their meta performance, and discover the most effective builds.
        </p>
      </header>

      <ChampionList champions={champions} version={version} />
    </div>
  );
}
