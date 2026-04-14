import { motion } from 'framer-motion';

/**
 * Premium CTA button with gold gradient and micro-animations.
 * variant: 'primary' | 'outline' | 'ghost'
 */
export default function Button({ children, variant = 'primary', className = '', onClick, type = 'button', ...rest }) {
  const base =
    'relative inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm uppercase tracking-[0.18em] font-sans font-medium transition-all duration-500 overflow-hidden group cursor-pointer';

  const variants = {
    primary: 'bg-gold-500 text-noir-950 hover:bg-gold-400 shadow-[0_0_0_0_rgba(212,160,23,0.4)] hover:shadow-[0_0_32px_0px_rgba(212,160,23,0.35)]',
    outline: 'border border-gold-500/60 text-gold-400 hover:bg-gold-500/10 hover:border-gold-400',
    ghost:   'text-cream/70 hover:text-gold-400',
  };

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {/* Shimmer overlay on hover */}
      {variant === 'primary' && (
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out pointer-events-none" />
      )}
      {children}
    </motion.button>
  );
}
