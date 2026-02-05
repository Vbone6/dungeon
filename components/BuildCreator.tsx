'use client';

import { useState } from 'react';
import Image from 'next/image';
import ItemPicker from './ItemPicker';

interface Item {
  id: string;
  name: string;
  plaintext: string;
  image: {
    full: string;
  };
}

interface BuildCreatorProps {
  championId: string;
  championName: string;
  items: Record<string, Item>;
  version: string;
}

export default function BuildCreator({ championId, championName, items, version }: BuildCreatorProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  const addItem = (id: string) => {
    if (selectedItems.length < 6) {
      setSelectedItems([...selectedItems, id]);
      setSaved(false);
    }
  };

  const removeItem = (index: number) => {
    const updated = [...selectedItems];
    updated.splice(index, 1);
    setSelectedItems(updated);
    setSaved(false);
  };

  const saveBuild = () => {
    if (selectedItems.length === 0) return;

    const builds = JSON.parse(localStorage.getItem('league_builds') || '[]');
    const newBuild = {
      id: Math.random().toString(36).slice(2, 11),
      championId,
      championName,
      items: selectedItems,
      createdAt: Date.now()
    };

    localStorage.setItem('league_builds', JSON.stringify([...builds, newBuild]));
    setSaved(true);
  };

  return (
    <div className="bg-grey-800 border border-gold-500/20 rounded-lg p-8 space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black uppercase italic text-white tracking-tight">
          Custom <span className="text-gold-500">Build Creator</span>
        </h2>
        <button
          onClick={saveBuild}
          disabled={selectedItems.length === 0 || saved}
          className={`px-6 py-2 text-xs font-bold uppercase tracking-widest transition-colors rounded ${
            saved
              ? 'bg-green-600 text-white cursor-default'
              : 'bg-gold-500 text-grey-900 hover:bg-gold-600 disabled:opacity-50 disabled:cursor-not-allowed'
          }`}
        >
          {saved ? 'Build Saved!' : 'Save Build'}
        </button>
      </div>

      <div className="space-y-4">
        <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Your Build ({selectedItems.length}/6)</p>
        <div className="flex gap-4 min-h-[80px] p-4 bg-black/40 rounded border border-white/5">
          {selectedItems.map((id, i) => (
            <div key={`${id}-${i}`} className="group relative w-16 h-16 border border-gold-500/30 hover:border-gold-500 transition-colors">
              <Image
                src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${items[id].image.full}`}
                alt={items[id].name}
                fill
                className="object-cover"
              />
              <button
                onClick={() => removeItem(i)}
                className="absolute -top-2 -right-2 bg-red-600 text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ✕
              </button>
            </div>
          ))}
          {Array.from({ length: 6 - selectedItems.length }).map((_, i) => (
            <div key={`empty-${i}`} className="w-16 h-16 border border-white/5 bg-white/5 rounded" />
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-white/5">
        <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4">Item Catalog</p>
        <ItemPicker items={items} version={version} onSelectItem={addItem} />
      </div>
    </div>
  );
}
