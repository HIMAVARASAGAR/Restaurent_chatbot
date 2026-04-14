import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export default function ConciergeOverlay() {
  const isOpen = useAppStore((s) => s.conciergeOpen);
  const setOpen = useAppStore((s) => s.setConciergeOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => setOpen(false)}
          className="concierge-backdrop fixed inset-0 pointer-events-auto"
        />
      )}
    </AnimatePresence>
  );
}
