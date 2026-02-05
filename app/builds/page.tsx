'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface SavedBuild {
  id: string;
  championId: string;
  championName: string;
  items: string[];
  createdAt: number;
}

export default function BuildsPage() {
  const [allBuilds, setAllBuilds] = useState<SavedBuild[]>([]);
  const [version, setVersion] = useState('');

  useEffect(() => {
    const builds = JSON.parse(localStorage.getItem('league_builds') || '[]');
    setAllBuilds(builds);

    fetch('https://ddragon.leagueoflegends.com/api/versions.json')
      .then(res => res.json())
      .then(versions => setVersion(versions[0]));
  }, []);

  const deleteBuild = (id: string) => {
    const updated = allBuilds.filter(b => b.id !== id);
    localStorage.setItem('league_builds', JSON.stringify(updated));
    setAllBuilds(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-black uppercase italic tracking-tighter text-white mb-12 border-l-8 border-gold-500 pl-6">
        My Custom <span className="text-gold-500">Builds</span>
      </h1>

      {allBuilds.length === 0 ? (
        <div className="bg-grey-800/50 border border-white/5 p-12 text-center rounded-lg">
          <p className="text-zinc-400 text-lg mb-6">You haven&apos;t created any custom builds yet.</p>
          <Link href="/" className="bg-gold-500 hover:bg-gold-600 text-grey-900 font-bold px-8 py-3 uppercase tracking-widest transition-colors rounded">
            Explore Champions
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {allBuilds.map((build) => (
            <div key={build.id} className="bg-grey-800 border border-gold-500/10 p-8 rounded-lg space-y-6 hover:border-gold-500/30 transition-colors">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-white uppercase tracking-wider">{build.championName}</h2>
                  <p className="text-zinc-500 text-xs uppercase tracking-widest">
                    {new Date(build.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-4">
                  <Link href={`/champion/${build.championId}`} className="text-gold-400 hover:text-gold-300 text-xs font-bold uppercase tracking-widest">
                    View Champion
                  </Link>
                  <button
                    onClick={() => deleteBuild(build.id)}
                    className="text-red-500 hover:text-red-400 text-xs font-bold uppercase tracking-widest"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 p-4 bg-black/20 rounded">
                {build.items.map((itemId, i) => (
                  <div key={i} className="group relative w-14 h-14 border border-gold-500/20">
                    {version && (
                      <Image
                        src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${itemId}.png`}
                        alt="Item"
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
