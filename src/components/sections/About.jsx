import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Heart, Leaf, Clock, Users } from 'lucide-react';

const values = [
  { icon: Heart,  title: 'Made with Love',    desc: 'Every loaf, every sandwich, every cup — made by real people who care.' },
  { icon: Leaf,   title: 'Local & Seasonal',   desc: 'We partner with regional farms within 200 miles to source our ingredients.' },
  { icon: Clock,  title: 'Baked Every Morning', desc: 'Nothing is day-old. If we don\'t sell it, we donate it to local food banks.' },
  { icon: Users,  title: 'Community Space',    desc: 'Our shops are gathering places — free wi-fi, long tables, good vibes.' },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  const revealRef = useScrollReveal('[data-reveal]');

  return (
    <section id="about" className="relative py-24 bg-white overflow-hidden">
      {/* Decorative shape */}
      <div className="absolute top-0 right-0 w-[360px] h-[360px] bg-brand-50 rounded-bl-[80px] opacity-70 -z-0 pointer-events-none" />

      <div className="section-pad max-w-screen-xl mx-auto relative z-10">

        {/* ── Top split ── */}
        <div ref={revealRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">

          {/* Visual collage */}
          <div data-reveal className="relative h-[420px]">
            {/* Main block */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.span
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-[8rem] select-none"
                >
                  🍞
                </motion.span>
              </div>
            </div>
            {/* Overlay cards */}
            <div className="absolute -bottom-5 -right-5 bg-brand-500 text-white rounded-2xl p-5 w-44 shadow-brand">
              <p className="font-display font-bold text-3xl">16+</p>
              <p className="font-body text-sm text-white/80 mt-1">Years of baking happiness</p>
            </div>
            <div className="absolute top-5 -left-4 bg-white rounded-2xl p-4 shadow-card-hover flex items-center gap-3">
              <span className="text-3xl">🌿</span>
              <div>
                <p className="font-body font-semibold text-warm-900 text-sm">100% Local</p>
                <p className="font-body text-warm-500 text-xs">sourced ingredients</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <span data-reveal className="pill bg-forest-500 text-white mb-5 inline-flex">Our Story</span>
            <h2 data-reveal className="font-display font-bold text-warm-950 mb-6" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', lineHeight: 1.1 }}>
              Started in a{' '}
              <span className="text-brand-500 relative">
                small kitchen.
                <svg className="absolute -bottom-1 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none">
                  <path d="M0 5 Q50 0 100 5 Q150 10 200 5" stroke="#E85D26" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
              <br />Still made that way.
            </h2>
            <div data-reveal className="space-y-4 font-body text-warm-600 text-base leading-relaxed mb-8">
              <p>
                Jon started Jon Doe in 2008 with a secondhand oven, a borrowed kitchen, and one killer sourdough recipe.
                What began as early-morning farmers market stalls grew — slowly, stubbornly — into four beloved neighbourhood spots across New York.
              </p>
              <p>
                No investors. No shortcuts. No PR agency. Just really good food made by people who
                love what they do, and a community that keeps coming back for more.
              </p>
            </div>
            <motion.button
              data-reveal
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.querySelector('#locations')?.scrollIntoView({ behavior: 'smooth' })}
              className="font-body font-semibold text-brand-500 flex items-center gap-2 hover:gap-3 transition-all duration-200 cursor-pointer"
            >
              Visit a Location
              <span className="inline-block">→</span>
            </motion.button>
          </div>
        </div>

        {/* ── Values grid ── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {values.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              className="group bg-warm-50 hover:bg-brand-50 rounded-2xl p-6 transition-all duration-400 border border-transparent hover:border-brand-100 cursor-default"
            >
              <div className="w-11 h-11 bg-brand-100 group-hover:bg-brand-500 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                <Icon size={20} className="text-brand-500 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-display font-bold text-warm-900 text-lg mb-2">{title}</h3>
              <p className="font-body text-warm-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
