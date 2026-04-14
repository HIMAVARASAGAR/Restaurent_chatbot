import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, MessageSquare, Sparkles } from 'lucide-react';
import { gsap } from 'gsap';
import { marqueeItems } from '../../utils/data';
import { useAppStore } from '../../store/useAppStore';

// ── Marquee ticker ──────────────────────────────────────────
function Marquee({ reverse = false }) {
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];
  return (
    <div className="flex overflow-hidden gap-0 whitespace-nowrap">
      <div className={`flex gap-0 ${reverse ? 'animate-[marquee2_32s_linear_infinite]' : 'animate-[marquee_32s_linear_infinite]'}`}>
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-4 font-display font-bold text-sm uppercase tracking-wider">
            <Star size={10} fill="currentColor" className="text-brand-500 shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Floating food card ──────────────────────────────────────
function FoodCard({ emoji, label, sub, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute bg-white rounded-2xl shadow-card-hover px-4 py-3 flex items-center gap-3 ${className}`}
      style={{ animation: `float ${4 + delay}s ease-in-out ${delay}s infinite` }}
    >
      <span className="text-2xl">{emoji}</span>
      <div>
        <p className="font-body font-semibold text-warm-900 text-sm leading-tight">{label}</p>
        {sub && <p className="font-body text-warm-400 text-xs">{sub}</p>}
      </div>
    </motion.div>
  );
}

// ── Hero visual blob ────────────────────────────────────────
function HeroVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Main blob */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-72 h-72 md:w-96 md:h-96"
      >
        {/* Animated morph blob */}
        <div
          className="blob absolute inset-0 bg-gradient-to-br from-brand-400 to-brand-600 opacity-20"
          style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
        />
        {/* Inner circle with big emoji */}
        <div className="absolute inset-8 bg-gradient-to-br from-orange-50 to-amber-100 rounded-full flex items-center justify-center shadow-[0_20px_60px_rgba(232,93,38,0.2)]">
          <motion.span
            animate={{ rotate: [0, -5, 5, -3, 0], y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-8xl md:text-9xl select-none"
          >
            🥐
          </motion.span>
        </div>

        {/* Orbiting dots */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-4 h-4 bg-brand-500 rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-2.5 h-2.5 bg-forest-500 rounded-full" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-3 h-3 bg-sun-500 rounded-full" />
        </motion.div>
      </motion.div>

      {/* Floating cards */}
      <FoodCard emoji="☕" label="Flat White" sub="$5" delay={0.6} className="top-4 -left-4 md:-left-16 z-10" />
      <FoodCard emoji="🥗" label="Harvest Bowl" sub="$15" delay={0.9} className="bottom-12 -left-8 md:-left-20 z-10" />
      <FoodCard emoji="🍳" label="Big Breakfast" sub="$15" delay={1.2} className="top-8 -right-4 md:-right-12 z-10" />
      <FoodCard emoji="⭐" label="4.9 · 2.4k reviews" delay={1.5} className="bottom-4 -right-2 md:-right-10 z-10" />
    </div>
  );
}

// ── Animated headline word ──────────────────────────────────
const words = ['Fresh.', 'Real.', 'Good.'];

function RotatingWord() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <AnimateWord key={idx} text={words[idx]} />
  );
}

function AnimateWord({ text }) {
  return (
    <motion.span
      key={text}
      initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="inline-block text-brand-500"
    >
      {text}
    </motion.span>
  );
}

// ── Main Hero ───────────────────────────────────────────────
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } };
const item = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const lineRef = useRef(null);
  const setConciergeOpen = useAppStore((s) => s.setConciergeOpen);

  useEffect(() => {
    if (lineRef.current) {
      gsap.fromTo(lineRef.current,
        { scaleX: 0 }, { scaleX: 1, duration: 1.4, delay: 0.8, ease: 'expo.out', transformOrigin: 'left' }
      );
    }
  }, []);

  return (
    <section id="hero" className="relative min-h-screen bg-warm-50 overflow-hidden">

      {/* Background circles */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-brand-50 opacity-60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-[400px] h-[400px] rounded-full bg-forest-50 opacity-40 blur-3xl pointer-events-none" />

      <div className="section-pad max-w-screen-xl mx-auto min-h-screen grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-28 pb-20">

        {/* ── Left: text ── */}
        <motion.div variants={stagger} initial="hidden" animate="show">

          {/* Badge */}
          <motion.div variants={item}>
            <span className="pill bg-brand-50 text-brand-600 mb-6 inline-flex">
              <Star size={10} fill="currentColor" />
              Voted NYC's Best Bakery 2024
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="font-display font-bold text-warm-950 leading-[1.02] mb-6"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
          >
            Food That's{' '}
            <span className="relative inline-block overflow-hidden">
              <RotatingWord />
            </span>
            <br />
            Every Single Day.
          </motion.h1>

          {/* Underline decoration */}
          <div className="mb-8 h-1 w-20 bg-brand-500 rounded-full" ref={lineRef} style={{ transformOrigin: 'left' }} />

          {/* Sub */}
          <motion.p
            variants={item}
            className="font-body text-warm-600 text-lg leading-relaxed mb-10 max-w-md"
          >
            Your neighbourhood bakery & kitchen. Handmade food, honest prices,
            and the best cup of coffee within a 10-block radius. Come as you are.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-3 mb-14">
            <button
              onClick={() => setConciergeOpen(true)}
              className="flex items-center gap-2 bg-warm-950 hover:bg-black text-white font-body font-semibold text-base px-6 py-3.5 rounded-full shadow-2xl transition-all duration-300 cursor-pointer group"
            >
              <Sparkles size={16} className="text-brand-400" />
              Order with JD Assistant
            </button>
            <button
              onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 bg-warm-100 hover:bg-warm-200 text-warm-800 font-body font-semibold text-base px-6 py-3.5 rounded-full transition-all duration-300 cursor-pointer"
            >
              See the Menu
            </button>
          </motion.div>

          {/* Trust bar */}
          <motion.div variants={item} className="flex items-center gap-6 text-sm font-body text-warm-500 flex-wrap">
            {[['4+', 'Locations'], ['2.4k+', 'Happy Reviews'], ['Since 2008', 'Family & Indie']].map(([val, lbl]) => (
              <div key={lbl} className="flex items-center gap-2">
                <span className="font-display font-bold text-warm-900 text-base">{val}</span>
                <span>{lbl}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right: visual ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-80 md:h-[520px] flex items-center justify-center"
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* ── Marquee ticker ── */}
      <div className="border-y border-warm-200 bg-warm-100 py-3.5 text-warm-700 overflow-hidden">
        <Marquee />
      </div>
    </section>
  );
}
