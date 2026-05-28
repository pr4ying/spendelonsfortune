import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface ReceiptProps {
  cart: CartItem[];
  benchmarkType: 'salary' | 'hdb';
}

export function Receipt({ cart, benchmarkType }: ReceiptProps) {
  const totalSpent = cart.reduce((sum, item) => sum + item.cost * item.quantity, 0);

  if (cart.length === 0) return null;

  return (
    <div className="max-w-2xl mx-auto mt-24 mb-16 p-10 bg-zinc-900/10 border border-zinc-800/80">
      <div className="text-center mb-12">
        <h2 className="font-serif text-xl tracking-[0.2em] text-zinc-400 uppercase mb-4">
          Your Receipt
        </h2>
        <div className="h-[1px] w-12 bg-zinc-700 mx-auto" />
      </div>
      
      <div className="space-y-5 font-sans text-xs tracking-widest text-zinc-300 uppercase">
        <AnimatePresence>
          {cart.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, margin: 0 }}
              transition={{ duration: 0.4 }}
              className="flex justify-between items-center group border-b border-zinc-900 pb-2"
            >
              <div className="flex gap-4 items-baseline text-zinc-500 group-hover:text-zinc-300 transition-colors">
                <span className="tabular-nums min-w-[2rem] text-right font-medium">{item.quantity}</span>
                <span className="text-[10px]">x</span>
                <span>{item.name}</span>
              </div>
              <span className="text-zinc-400 tabular-nums">
                ${(item.cost * item.quantity).toLocaleString()}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-12 mb-6 py-8 flex flex-col md:flex-row justify-between items-center border-t border-b border-zinc-800/50 gap-4">
        <span className="font-sans text-xs tracking-[0.3em] uppercase text-zinc-600">Total Spent</span>
        <span className="font-serif text-2xl md:text-3xl text-zinc-100 tabular-nums tracking-tight">
          ${totalSpent.toLocaleString()}
        </span>
      </div>

      <div className="mb-12 text-center px-4">
        <p className="font-sans text-xs font-light tracking-wide text-zinc-500 uppercase">
          Equivalent to <span className="text-zinc-300 font-medium tabular-nums">
            {benchmarkType === 'salary' 
              ? (totalSpent / 60000).toLocaleString(undefined, { maximumFractionDigits: 1 })
              : (totalSpent / 450000).toLocaleString(undefined, { maximumFractionDigits: 1 })
            }
          </span> {benchmarkType === 'salary' ? 'average Singaporean annual salaries ($60k/yr)' : '4-Room HDB BTO Flats ($450k/ea)'}
        </p>
      </div>
      
      <div className="text-center text-zinc-700 text-[9px] font-sans tracking-[0.4em] uppercase">
        End of Statement
      </div>
    </div>
  );
}
