import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react';
import { locations } from '../../utils/data';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const card = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const areaColors = {
  'Downtown':    { bg: 'bg-brand-50',  accent: 'bg-brand-500',  text: 'text-brand-600' },
  'Midtown':     { bg: 'bg-amber-50',  accent: 'bg-amber-500',  text: 'text-amber-700' },
  'Brooklyn':    { bg: 'bg-emerald-50',accent: 'bg-emerald-500',text: 'text-emerald-700' },
  'Williamsburg':{ bg: 'bg-purple-50', accent: 'bg-purple-500', text: 'text-purple-700' },
};

function LocationCard({ loc }) {
  const colors = areaColors[loc.area] || areaColors['Downtown'];
  return (
    <motion.div
      variants={card}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className={`${colors.bg} rounded-2xl p-6 flex flex-col gap-5 border border-warm-100 hover:shadow-card-hover transition-all duration-400 cursor-default`}
    >
      {/* Area badge */}
      <div className="flex items-start justify-between">
        <span className={`pill ${colors.accent} text-white text-[10px]`}>
          {loc.area}
        </span>
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(loc.address + ', ' + loc.city)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${colors.text} hover:opacity-60 transition-opacity`}
        >
          <ArrowUpRight size={18} />
        </a>
      </div>

      {/* Details */}
      <div className="space-y-3 flex-1">
        <div className="flex items-start gap-3">
          <MapPin size={15} className="text-warm-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-body font-semibold text-warm-900 text-sm">{loc.address}</p>
            <p className="font-body text-warm-500 text-xs">{loc.city}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock size={15} className="text-warm-400 mt-0.5 shrink-0" />
          <p className="font-body text-warm-600 text-xs leading-relaxed">{loc.hours}</p>
        </div>
        <div className="flex items-center gap-3">
          <Phone size={15} className="text-warm-400 shrink-0" />
          <a href={`tel:${loc.phone}`} className={`font-body text-sm font-medium ${colors.text} hover:opacity-70 transition-opacity`}>
            {loc.phone}
          </a>
        </div>
      </div>

      {/* CTA */}
      <button className="w-full bg-white hover:bg-warm-50 text-warm-800 font-body font-semibold text-sm py-2.5 rounded-xl border border-warm-200 transition-all duration-200 cursor-pointer">
        Get Directions
      </button>
    </motion.div>
  );
}

export default function Locations() {
  return (
    <section id="locations" className="py-24 bg-warm-50">
      <div className="section-pad max-w-screen-xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="pill bg-brand-100 text-brand-600 mb-5 inline-flex">Find Us</span>
          <h2 className="font-display font-bold text-warm-950 mb-4" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
            We're in your neighbourhood.
          </h2>
          <p className="font-body text-warm-500 text-base max-w-md mx-auto">
            Four locations across New York — more on the way. Find your local Jon Doe.
          </p>
        </div>

        {/* Location cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {locations.map((loc) => (
            <LocationCard key={loc.id} loc={loc} />
          ))}
        </motion.div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 bg-brand-500 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <h3 className="font-display font-bold text-white text-2xl md:text-3xl mb-2">
              Bringing Jon Doe to you.
            </h3>
            <p className="font-body text-white/75 text-base">
              Catering, corporate orders, and event packages — let's make it happen.
            </p>
          </div>
          <button className="shrink-0 bg-white text-brand-600 font-body font-bold text-sm px-7 py-3.5 rounded-full hover:bg-warm-100 transition-all duration-300 shadow-lg cursor-pointer">
            Get in Touch
          </button>
        </motion.div>
      </div>
    </section>
  );
}
