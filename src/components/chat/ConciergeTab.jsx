import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { Sparkles } from 'lucide-react';

export default function ConciergeTab() {
  const isOpen = useAppStore((s) => s.conciergeOpen);
  const setOpen = useAppStore((s) => s.setConciergeOpen);
  const [shouldPulse, setShouldPulse] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldPulse(false);
      return;
    }
    // Delay pulse to grab attention after site landing
    const timer = setTimeout(() => setShouldPulse(true), 15000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  if (isOpen) return null;

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden lg:block"
    >
      <button
        onClick={() => setOpen(true)}
        className="group relative flex items-center bg-warm-950 text-white py-4 px-2 rounded-l-2xl shadow-2xl transition-all duration-500 hover:pr-6 cursor-pointer border-t border-b border-l border-white/10"
      >
        <div className="flex flex-col items-center gap-4">
          <motion.div
            animate={shouldPulse ? { 
              scale: [1, 1.2, 1],
              rotate: [0, 15, -15, 0]
            } : { rotate: [0, 15, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <Sparkles size={18} className={`${shouldPulse ? 'text-brand-400' : 'text-warm-400'}`} />
            
            {/* Notification Badge */}
            {shouldPulse && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-brand-500 rounded-full border-2 border-warm-950"
              />
            )}
          </motion.div>
          <span className="[writing-mode:vertical-lr] font-display font-bold text-xs uppercase tracking-[0.2em] text-warm-200 group-hover:text-white transition-colors">
            Digital Concierge
          </span>
        </div>
        
        {/* Animated glow */}
        <div className={`absolute inset-0 rounded-l-2xl bg-brand-500/20 transition-opacity blur-xl -z-10 ${shouldPulse ? 'opacity-100 animate-pulse' : 'opacity-0 group-hover:opacity-100'}`} />
      </button>
    </motion.div>
  );
}
