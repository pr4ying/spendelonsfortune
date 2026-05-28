import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { ItemCard } from './components/ItemCard';
import { Receipt } from './components/Receipt';
import { Intro } from './components/Intro';
import { MilestoneToast } from './components/MilestoneToast';
import { TriviaModal } from './components/TriviaModal';
import { ITEMS, ELON_TOTAL_WEALTH } from './data';
import { useCart } from './hooks/useCart';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [benchmarkType, setBenchmarkType] = useState<'salary' | 'hdb'>('salary');
  
  const {
    cart,
    cartItems,
    totalSpent,
    remaining,
    handleAdd,
    handleRemove,
    handleReset,
    activeTrivia,
    closeTrivia,
  } = useCart();

  return (
    <div className="min-h-[100dvh] bg-zinc-950 font-sans selection:bg-zinc-800">
      
      <AnimatePresence>
        {showIntro && <Intro onEnter={() => setShowIntro(false)} key="intro" />}
      </AnimatePresence>

      <Header 
        spent={totalSpent} 
        onReset={handleReset} 
        benchmarkType={benchmarkType}
        onToggleBenchmark={() => setBenchmarkType(prev => prev === 'salary' ? 'hdb' : 'salary')} 
      />

      <main className="max-w-6xl mx-auto px-6 py-16 pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 gap-y-12 mb-12">
          {ITEMS.map(item => (
            <ItemCard
              key={item.id}
              item={item}
              quantity={cart[item.id] || 0}
              onAdd={() => handleAdd(item.id, item.cost)}
              onRemove={() => handleRemove(item.id)}
              canAfford={remaining >= item.cost}
            />
          ))}
        </div>

        <Receipt cart={cartItems} benchmarkType={benchmarkType} />
      </main>

      <MilestoneToast totalSpent={totalSpent} totalWealth={ELON_TOTAL_WEALTH} />
      
      <TriviaModal 
        trivia={activeTrivia} 
        onClose={closeTrivia} 
      />
    </div>
  );
}
