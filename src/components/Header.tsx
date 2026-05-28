import { motion } from 'motion/react';
import { ELON_TOTAL_WEALTH } from '../data';

interface HeaderProps {
  spent: number;
  onReset: () => void;
  benchmarkType: 'salary' | 'hdb';
  onToggleBenchmark: () => void;
}

export function Header({ spent, onReset, benchmarkType, onToggleBenchmark }: HeaderProps) {
  const remaining = ELON_TOTAL_WEALTH - spent;
  const percentageSpent = (spent / ELON_TOTAL_WEALTH) * 100;

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-900 pt-8 pb-6 px-6 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] flex flex-col items-center relative">
      <div className="absolute top-6 left-6 md:left-8 lg:left-12">
        <button
          onClick={onToggleBenchmark}
          className="text-[9px] tracking-[0.2em] uppercase font-sans text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          Compare: {benchmarkType === 'salary' ? 'Salary' : 'HDB'}
        </button>
      </div>
      <div className="absolute top-6 right-6 md:right-8 lg:right-12">
        <button
          onClick={onReset}
          disabled={spent === 0}
          className="text-[9px] tracking-[0.2em] uppercase font-sans text-zinc-500 hover:text-zinc-300 disabled:opacity-0 transition-opacity"
        >
          Reset
        </button>
      </div>
      <div className="max-w-4xl w-full flex flex-col items-center gap-2">
        <h1 className="text-zinc-500 text-[10px] tracking-[0.2em] font-sans uppercase">
          Remaining Balance
        </h1>
        
        <div className="text-4xl md:text-5xl lg:text-6xl font-serif text-zinc-100 tracking-tight tabular-nums relative">
          <span className="text-zinc-600 absolute -left-8 md:-left-10 text-2xl md:text-3xl lg:text-4xl top-1 md:top-2">$</span>
          {remaining.toLocaleString()}
        </div>

        <div className="w-full h-[1px] bg-zinc-800 mt-6 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-zinc-700 to-zinc-400"
            initial={{ width: 0 }}
            animate={{ width: `${percentageSpent}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
        <div className="w-full flex justify-between text-[9px] text-zinc-500 font-sans tracking-widest uppercase mt-2">
          <span>0%</span>
          <span>
            {percentageSpent > 0 && percentageSpent < 0.01 
              ? '<0.01' 
              : percentageSpent.toFixed(2)}% Spent
          </span>
        </div>
      </div>
    </header>
  );
}
