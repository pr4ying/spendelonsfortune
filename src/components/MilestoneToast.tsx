import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface MilestoneToastProps {
  totalSpent: number;
  totalWealth: number;
}

const MILESTONES = [
  { threshold: 1, message: "1% of wealth spent. Keep going!" },
  { threshold: 5, message: "5% spent! Small dent." },
  { threshold: 10, message: "10% of the fortune gone." },
  { threshold: 25, message: "25% spent! This is getting serious." },
  { threshold: 50, message: "50% halfway there. Unbelievable." },
  { threshold: 75, message: "75% spent! A spending machine." },
  { threshold: 100, message: "100% spent! You actually did it." },
];

export function MilestoneToast({ totalSpent, totalWealth }: MilestoneToastProps) {
  const [activeMessage, setActiveMessage] = useState<string | null>(null);
  const [reachedMilestones, setReachedMilestones] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (totalSpent === 0) {
      setReachedMilestones((prev) => prev.size > 0 ? new Set() : prev);
      setActiveMessage(null);
      return;
    }

    const percentage = (totalSpent / totalWealth) * 100;
    
    // Find the highest milestone reached that hasn't been shown yet
    const newMilestone = MILESTONES.slice().reverse().find(
      (m) => percentage >= m.threshold && !reachedMilestones.has(m.threshold)
    );

    if (newMilestone) {
      setActiveMessage(newMilestone.message);
      setReachedMilestones((prev) => {
        const next = new Set(prev);
        // Also add any smaller milestones so we don't trigger them if we jumped over them
        MILESTONES.forEach(m => {
          if (m.threshold <= newMilestone.threshold) {
             next.add(m.threshold);
          }
        });
        return next;
      });
      
      const timer = setTimeout(() => {
        setActiveMessage(null);
      }, 4000);
      
      return () => clearTimeout(timer);
    }
  }, [totalSpent, totalWealth, reachedMilestones]);

  return (
    <AnimatePresence>
      {activeMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95, x: "-50%" }}
          animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
          exit={{ opacity: 0, y: 20, scale: 0.95, x: "-50%" }}
          className="fixed bottom-12 left-1/2 z-[100] pointer-events-none"
        >
          <div className="bg-zinc-100 text-zinc-950 px-6 py-4 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.1)] border border-zinc-200 flex items-center justify-center">
            <p className="font-sans text-sm font-semibold tracking-wide uppercase">
              {activeMessage}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
