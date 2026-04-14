import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, MessageSquare } from 'lucide-react';
import { navLinks } from '../../utils/data';
import { useAppStore } from '../../store/useAppStore';

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (href) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const setConciergeOpen = useAppStore((s) => s.setConciergeOpen);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-warm-50/95 backdrop-blur-md shadow-[0_1px_0_rgba(26,18,8,0.06)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="section-pad max-w-screen-xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); go('#hero'); }}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-display font-bold text-sm">J</span>
            </div>
            <div>
              <span className="font-display font-bold text-warm-950 text-lg leading-none tracking-tight">
                Jon Doe
              </span>
              <span className="block text-[9px] uppercase tracking-[0.3em] text-warm-500 font-body leading-none mt-0.5">
                Bakery & Kitchen
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => go(link.href)}
                className="px-4 py-2 text-sm font-body font-medium text-warm-700 hover:text-brand-500 hover:bg-brand-50 rounded-full transition-all duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setConciergeOpen(true)}
              className="group flex items-center gap-2 text-sm font-body font-medium text-warm-700 hover:text-brand-500 transition-colors duration-200 cursor-pointer"
            >
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full group-hover:animate-pulse" />
              Concierge
            </button>
            <button
              onClick={() => setConciergeOpen(true)}
              className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-body font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-brand cursor-pointer"
            >
              <ShoppingBag size={15} />
              Order Now
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full bg-warm-100 hover:bg-brand-50 text-warm-700 hover:text-brand-500 transition-all duration-200"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-0 z-40 pt-20 pb-8 bg-warm-50/98 backdrop-blur-xl shadow-card-hover"
          >
            <div className="section-pad flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => go(link.href)}
                  className="text-left py-3 px-4 font-display font-bold text-2xl text-warm-900 hover:text-brand-500 hover:bg-brand-50 rounded-2xl transition-all duration-200 cursor-pointer"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.06 }}
                onClick={() => { setMobileOpen(false); setConciergeOpen(true); }}
                className="mt-4 w-full bg-brand-500 text-white font-body font-semibold text-base py-3.5 rounded-full hover:bg-brand-600 transition-all duration-300 cursor-pointer"
              >
                Order Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
