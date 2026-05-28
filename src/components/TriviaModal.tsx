import { motion, AnimatePresence } from 'motion/react';
import { icons } from 'lucide-react';

interface TriviaModalProps {
  trivia: string | null;
  onClose: () => void;
}

export function TriviaModal({ trivia, onClose }: TriviaModalProps) {
  return (
    <AnimatePresence>
      {trivia && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-zinc-950/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 shadow-2xl relative text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center border border-zinc-700 text-zinc-300">
              <icons.Info size={24} />
            </div>
            <h3 className="font-serif text-2xl text-zinc-100 mt-4 mb-4 tracking-tight">Did you know?</h3>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed mb-8">
              {trivia}
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-zinc-100 text-zinc-950 font-sans text-xs font-semibold uppercase tracking-widest hover:bg-white transition-colors"
            >
              Fascinating
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
