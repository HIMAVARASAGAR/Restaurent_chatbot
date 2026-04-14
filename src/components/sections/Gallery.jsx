import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { galleryItems } from '../../utils/data';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const card = {
  hidden: { opacity: 0, scale: 0.92 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

function GalleryCard({ item, onOpen }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      variants={card}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onOpen(item)}
      className={`relative overflow-hidden rounded-2xl cursor-pointer ${item.span} min-h-[180px]`}
    >
      {/* Visual */}
      <div className={`absolute inset-0 bg-gradient-to-br ${item.color}`} />
      {/* Emoji centred */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          animate={{ scale: hovered ? 1.2 : 1, rotate: hovered ? 5 : 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="text-6xl select-none"
        >
          {['☕','🥐','🥗','🍳','🥪','🍌'][item.id % 6]}
        </motion.span>
      </div>
      {/* Overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-warm-950/40 flex items-end p-4"
          >
            <div className="flex items-center justify-between w-full">
              <p className="font-display font-bold text-white text-lg">{item.title}</p>
              <ZoomIn size={18} className="text-white/80" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Lightbox({ item, onClose }) {
  if (!item) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-warm-950/80 backdrop-blur-xl flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.88, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-3xl overflow-hidden max-w-xl w-full shadow-[0_32px_80px_rgba(0,0,0,0.3)]"
      >
        <div className={`w-full h-72 bg-gradient-to-br ${item.color} flex items-center justify-center`}>
          <span className="text-[8rem] select-none">
            {['☕','🥐','🥗','🍳','🥪','🍌'][item.id % 6]}
          </span>
        </div>
        <div className="p-6">
          <h3 className="font-display font-bold text-warm-950 text-2xl mb-1">{item.title}</h3>
          <p className="font-body text-warm-500 text-sm">Jon Doe Bakery & Kitchen</p>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-warm-700 hover:text-brand-500 transition-colors shadow-card cursor-pointer"
        >
          <X size={16} />
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="section-pad max-w-screen-xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <span className="pill bg-forest-100 text-forest-600 mb-4 inline-flex" style={{ color: '#2A4D3E', backgroundColor: '#dcfce7' }}>
              Gallery
            </span>
            <h2 className="font-display font-bold text-warm-950" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.1 }}>
              Life inside Jon Doe.
            </h2>
          </div>
          <p className="font-body text-warm-500 text-base max-w-xs">
            Behind the counter, at the table, and in the oven.
          </p>
        </div>

        {/* Mosaic grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 md:grid-cols-3 grid-rows-3 gap-3 auto-rows-[180px]"
        >
          {galleryItems.map((item) => (
            <GalleryCard key={item.id} item={item} onOpen={setActive} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {active && <Lightbox item={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
