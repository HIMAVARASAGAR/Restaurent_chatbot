import { motion } from 'framer-motion';

export const quickActions = [
  { label: 'Booking Inquiry', message: 'I\'d like to make a reservation.' },
  { label: 'Menu Selection', message: 'Can you tell me what\'s on the menu?' },
  { label: 'Location Details', message: 'What locations do you have and what are the hours?' },
  { label: 'Dietary Options', message: 'What vegan or vegetarian options do you have?' },
  { label: 'Catering Services', message: 'I need catering for an event. Can you help?' },
  { label: 'Beverage List', message: 'Tell me about your coffee options.' },
];

export default function QuickActions({ onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {quickActions.map(({ label, message }, i) => (
        <motion.button
          key={label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => onSelect(message)}
          className="text-xs font-body font-medium text-warm-700 bg-warm-50 hover:bg-brand-50 hover:text-brand-600 border border-warm-200 hover:border-brand-200 px-3 py-2 rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap"
        >
          {label}
        </motion.button>
      ))}
    </div>
  );
}
