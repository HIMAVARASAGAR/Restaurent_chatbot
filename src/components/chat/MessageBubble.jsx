import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { useAppStore } from '../../store/useAppStore';
import { ArrowRight, MapPin, Calendar, Clock } from 'lucide-react';

/** Specialized Card for Menu Items */
function MenuActionCard({ item }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-warm-50 border border-warm-200 rounded-xl p-3 my-2 flex items-center gap-3 group cursor-pointer hover:border-brand-300 hover:bg-white transition-all shadow-sm"
    >
      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
        {item.emoji}
      </div>
      <div className="flex-1">
        <p className="font-display font-bold text-warm-900 text-sm">{item.name}</p>
        <p className="font-body text-warm-500 text-[11px]">{item.price}</p>
      </div>
      <ArrowRight size={14} className="text-warm-300 group-hover:text-brand-500 transition-colors" />
    </motion.div>
  );
}

/** Specialized Card for Location/Booking */
function LocationActionCard({ loc }) {
  return (
    <div className="bg-brand-50 border border-brand-100 rounded-xl p-3 my-2 space-y-2">
      <div className="flex items-center gap-2">
        <MapPin size={12} className="text-brand-500" />
        <p className="font-display font-bold text-brand-900 text-xs uppercase tracking-wider">{loc.area}</p>
      </div>
      <p className="font-body text-warm-700 text-[11px] leading-tight">{loc.address}</p>
      <button className="w-full bg-brand-500 text-white font-body font-bold text-[10px] py-2 rounded-lg hover:bg-brand-600 transition-colors uppercase tracking-widest">
        Book Now
      </button>
    </div>
  );
}

/** Animated typing indicator */
export function TypingIndicator() {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-warm-900 flex items-center justify-center shrink-0">
        <span className="text-white font-display font-bold text-[10px]">JD</span>
      </div>
      <div className="bg-white border border-warm-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex gap-1.5 items-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 bg-warm-300 rounded-full block"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}

/** Single chat message bubble - Overhauled for Enterprise Look */
export function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  // Check for specialized content patterns (Simulated Action Cards)
  const isMenuCard = !isUser && message.content.includes('[CARD_MENU]');
  const isLocationCard = !isUser && message.content.includes('[CARD_LOCATION]');

  // Clean up content by removing card tokens
  const displayContent = message.content
    .replace('[CARD_MENU]', '')
    .replace('[CARD_LOCATION]', '');

  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} max-w-full`}
    >
      {/* Avatar (Bot Only) */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-warm-900 flex items-center justify-center shrink-0 mt-1 shadow-md border-2 border-white">
          <span className="text-white font-display font-bold text-[10px]">JD</span>
        </div>
      )}

      {/* Bubble Container */}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[85%]`}>
        <div
          className={`px-4 py-3 rounded-2xl text-[14px] font-body leading-relaxed shadow-sm ${
            isUser
              ? 'bg-brand-500 text-white rounded-tr-sm'
              : 'bg-white border border-warm-100 text-warm-900 rounded-tl-sm'
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap">{displayContent}</p>
          ) : (
            <div className="prose prose-sm max-w-none prose-p:my-1 prose-strong:text-warm-950 prose-strong:font-bold">
              <ReactMarkdown>{displayContent}</ReactMarkdown>
            </div>
          )}
          
          {/* Action Cards Injection */}
          {isMenuCard && (
            <MenuActionCard item={{ name: 'Butter Croissant', emoji: '🥐', price: '$4.50' }} />
          )}
          {isLocationCard && (
            <LocationActionCard loc={{ area: 'Brooklyn', address: '160 Court St, NY 11201' }} />
          )}
        </div>
        
        {/* Timestamp / Status (Optional) */}
        {!isUser && message.content && (
          <span className="text-[10px] font-body text-warm-400 mt-1 ml-1 uppercase tracking-tighter">JD · Just now</span>
        )}
      </div>
    </motion.div>
  );
}
