'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Item {
  id: string;
  name: string;
  plaintext: string;
  image: {
    full: string;
  };
}

interface ItemPickerProps {
  items: Record<string, Item>;
  version: string;
  onSelectItem: (id: string) => void;
}

export default function ItemPicker({ items, version, onSelectItem }: ItemPickerProps) {
  const [search, setSearch] = useState('');

  const itemArray = Object.entries(items)
    .filter(([, item]) => item.name && !item.name.includes('placeholder'))
    .map(([id, item]) => ({ ...item, id }));

  const filtered = itemArray.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 50); // Limit to 50 for performance

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Search items..."
        className="w-full bg-black/40 border border-gold-500/20 text-white px-4 py-2 text-sm focus:border-gold-500 outline-none transition-colors"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-2 max-h-64 overflow-y-auto p-2 bg-black/20 rounded">
        {filtered.map(item => (
          <button
            key={item.id}
            onClick={() => onSelectItem(item.id)}
            className="group relative aspect-square border border-white/5 hover:border-gold-500 transition-colors"
            title={item.name}
          >
            <Image
              src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${item.image.full}`}
              alt={item.name}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
