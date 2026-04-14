import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menuCategories, menuItems } from '../../utils/data';
import { Plus, Flame, Leaf } from 'lucide-react';

// Tag colour map
const tagColors = {
  'Bestseller':       'bg-brand-500 text-white',
  'Fan Fave':         'bg-sun-500 text-warm-900',
  'Vegan':            'bg-forest-500 text-white',
  'Vegetarian':       'bg-green-100 text-green-700',
  'Healthy':          'bg-emerald-100 text-emerald-700',
  'New':              'bg-brand-100 text-brand-600',
  'Baked Fresh':      'bg-amber-100 text-amber-700',
  'House Bread':      'bg-orange-100 text-orange-700',
  'Weekend Special':  'bg-purple-100 text-purple-700',
  'Vegan Option':     'bg-green-50 text-green-600',
  'Coffee':           'bg-amber-200 text-amber-900',
  'Fresh':            'bg-cyan-100 text-cyan-700',
  default:            'bg-warm-100 text-warm-600',
};

function getTagClass(tag) {
  return tagColors[tag] || tagColors.default;
}

function MenuCard({ item }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all duration-400 flex flex-col gap-4 group border border-warm-100"
    >
      {/* Emoji visual */}
      <div className="h-28 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl flex items-center justify-center group-hover:from-brand-50 group-hover:to-orange-50 transition-all duration-400">
        <span className="text-5xl select-none group-hover:scale-110 transition-transform duration-400">
          {item.emoji}
        </span>
      </div>

      {/* Tags */}
      {item.tags.length > 0 && (
        <div className="flex gap-1.5 flex-wrap">
          {item.tags.map((tag) => (
            <span key={tag} className={`pill text-[9px] py-0.5 px-2 ${getTagClass(tag)}`}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Name + desc */}
      <div className="flex-1">
        <h3 className="font-display font-bold text-warm-950 text-lg mb-1 leading-tight">{item.name}</h3>
        <p className="font-body text-warm-500 text-sm leading-relaxed line-clamp-2">{item.desc}</p>
      </div>

      {/* Footer: price + add */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-warm-100">
        <div>
          <p className="font-display font-bold text-warm-950 text-xl">{item.price}</p>
          {item.calories && (
            <p className="font-body text-warm-400 text-xs flex items-center gap-1 mt-0.5">
              <Flame size={9} />
              {item.calories}
            </p>
          )}
        </div>
        <motion.button
          onClick={handleAdd}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          className={`w-10 h-10 rounded-full flex items-center justify-center font-body font-semibold text-sm transition-all duration-300 cursor-pointer ${
            added
              ? 'bg-forest-500 text-white'
              : 'bg-brand-50 text-brand-500 hover:bg-brand-500 hover:text-white'
          }`}
        >
          {added ? '✓' : <Plus size={18} />}
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function Menu() {
  const [active, setActive] = useState('All Day');

  const filtered = active === 'All' ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="py-24 bg-warm-50">
      <div className="section-pad max-w-screen-xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="pill bg-brand-100 text-brand-600 mb-4 inline-flex">The Menu</span>
            <h2 className="font-display font-bold text-warm-950" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
              What's good today?
            </h2>
          </div>
          <p className="font-body text-warm-500 text-base max-w-xs">
            Everything made fresh in-house. No microwaves. No freezers. Just real food.
          </p>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 flex-wrap mb-10">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`pill text-sm cursor-pointer transition-all duration-200 ${
                active === cat
                  ? 'bg-brand-500 text-white shadow-brand'
                  : 'bg-white text-warm-700 hover:bg-brand-50 hover:text-brand-600 shadow-card border border-warm-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Allergy note */}
        <p className="mt-10 font-body text-warm-400 text-xs text-center flex items-center justify-center gap-1">
          <Leaf size={11} />
          Please let us know about any allergies or dietary needs. We're happy to accommodate.
        </p>
      </div>
    </section>
  );
}
