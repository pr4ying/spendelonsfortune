import { icons } from 'lucide-react';
import { Item } from '../types';

interface ItemCardProps {
  item: Item;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
  canAfford: boolean;
  key?: string;
}

export function ItemCard({ item, quantity, onAdd, onRemove, canAfford }: ItemCardProps) {
  // @ts-ignore - dynamic icon loading
  const Icon = icons[item.iconName] || icons.Circle;

  return (
    <div className="group h-full flex flex-col items-center justify-between text-center bg-zinc-900/10 border border-zinc-900 p-6 md:p-8 transition-all hover:bg-zinc-900/40 hover:border-zinc-700/50">
      
      <div className="flex flex-col items-center">
        <div className="mb-6 text-zinc-600 transition-colors duration-500 group-hover:text-zinc-300">
          <Icon size={46} strokeWidth={1} />
        </div>
        
        <h3 className="font-serif text-lg leading-snug tracking-wide text-zinc-300 mb-2 w-full break-words">{item.name}</h3>
        <p className="font-sans text-xs tracking-widest text-zinc-500 mb-8 tabular-nums">
          ${item.cost.toLocaleString()}
        </p>
      </div>

      <div className="flex items-center justify-between w-full max-w-[140px] px-2 py-1.5 border border-zinc-800/80 bg-zinc-950/80 rounded-full transition-colors group-hover:border-zinc-700">
        <button
          onClick={onRemove}
          disabled={quantity === 0}
          className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 rounded-full disabled:opacity-20 disabled:hover:bg-transparent transition-all"
          aria-label="Remove"
        >
          <icons.Minus size={14} strokeWidth={1.5} />
        </button>
        <span className="font-sans text-xs font-semibold text-zinc-400 w-8 text-center tabular-nums">
          {quantity}
        </span>
        <button
          onClick={onAdd}
          disabled={!canAfford}
          className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 rounded-full disabled:opacity-20 disabled:hover:bg-transparent transition-all"
          aria-label="Add"
        >
          <icons.Plus size={14} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
