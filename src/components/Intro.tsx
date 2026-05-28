import { motion } from 'motion/react';
import { ELON_TOTAL_WEALTH } from '../data';

interface IntroProps {
  onEnter: () => void;
  key?: string;
}

export function Intro({ onEnter }: IntroProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 1.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-950 p-6 text-center"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 1 }}
        className="max-w-3xl"
      >
        <span className="text-zinc-500 tracking-[0.3em] text-xs uppercase font-sans mb-6 block">
          Let's be real
        </span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-zinc-100 font-normal tracking-tight mb-8">
          Spend Elon's Money
        </h1>
        <div className="text-zinc-400 font-sans text-base md:text-lg font-light leading-relaxed mb-12 space-y-6">
          <p>
            It's no secret that wealth is insanely concentrated at the top. A few billionaires have more money than they could possibly spend in a thousand lifetimes.
          </p>
          <p>
            This site is just a fun way to visualise exactly how ridiculous Elon Musk's net worth is, but put into a context we actually understand in Singapore.
          </p>
          <p>
            You've got a casual <span className="text-zinc-200 font-medium">${(ELON_TOTAL_WEALTH / 1000000000).toLocaleString()} Billion</span> to blow on anything from Cai Png and Grab rides to Good Class Bungalows and literally buying out Singtel. Go wild and see how hard it actually is to run out of money.
          </p>
        </div>

        <motion.button
          onClick={onEnter}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group relative inline-flex items-center justify-center gap-4 border border-zinc-700 bg-zinc-900/50 px-8 py-4 text-xs uppercase tracking-widest text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
        >
          Start Spending
          <motion.span
            className="inline-block transition-transform group-hover:translate-x-1"
          >
            →
          </motion.span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
