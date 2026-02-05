'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Champion {
  id: string;
  name: string;
  title: string;
  image: {
    full: string;
  };
  tags: string[];
}

interface ChampionListProps {
  champions: Record<string, Champion>;
  version: string;
}

export default function ChampionList({ champions, version }: ChampionListProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const championArray = Object.values(champions);
  const tags = ['All', 'Assassin', 'Fighter', 'Mage', 'Marksman', 'Support', 'Tank'];

  const filtered = championArray.filter(champ => {
    const matchesSearch = champ.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || champ.tags.includes(filter);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-grey-900 p-6 border border-gold-500/10 rounded-lg">
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Search Champion..."
            className="w-full bg-black/40 border border-gold-500/20 text-white px-4 py-2 pl-10 focus:border-gold-500 outline-none transition-colors"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="absolute left-3 top-2.5 text-zinc-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-1.5 text-xs font-bold uppercase tracking-widest transition-all ${
                filter === tag
                  ? 'bg-gold-500 text-grey-900'
                  : 'bg-black/40 text-zinc-400 hover:text-gold-400 border border-gold-500/20'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {filtered.map(champ => (
          <Link
            key={champ.id}
            href={`/champion/${champ.id}`}
            className="group relative bg-black border border-gold-500/10 hover:border-gold-500/50 transition-all overflow-hidden"
          >
            <div className="aspect-[4/5] relative">
              <Image
                src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champ.image.full}`}
                alt={champ.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-sm font-black uppercase italic tracking-tighter text-white group-hover:text-gold-400 transition-colors">
                {champ.name}
              </h3>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest truncate">
                {champ.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
