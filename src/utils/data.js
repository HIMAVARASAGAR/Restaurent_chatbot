// ── Menu ───────────────────────────────────────────────────
export const menuCategories = ['All Day', 'Bakery', 'Sandwiches', 'Salads & Bowls', 'Drinks'];

export const menuItems = [
  // All Day
  {
    id: 1, category: 'All Day',
    name: 'Avocado Toast',
    desc: 'Sourdough, smashed avo, everything bagel spice, poached egg, chilli flakes',
    price: '$13',
    tags: ['Fan Fave', 'Vegetarian'],
    calories: '420 kcal',
    emoji: '🥑',
  },
  {
    id: 2, category: 'All Day',
    name: 'The Classic Breakfast',
    desc: 'Two eggs your way, streaky bacon, hash brown, grilled tomato, sourdough toast',
    price: '$15',
    tags: ['Bestseller'],
    calories: '680 kcal',
    emoji: '🍳',
  },
  {
    id: 3, category: 'All Day',
    name: 'Granola Bowl',
    desc: 'House granola, coconut yoghurt, seasonal fruit, honey drizzle, seeds',
    price: '$11',
    tags: ['Vegan', 'Healthy'],
    calories: '380 kcal',
    emoji: '🥣',
  },
  {
    id: 4, category: 'All Day',
    name: 'Big Pancakes',
    desc: 'Buttermilk stack (x3), whipped butter, maple syrup, fresh berries',
    price: '$14',
    tags: ['Weekend Special'],
    calories: '720 kcal',
    emoji: '🥞',
  },

  // Bakery
  {
    id: 5, category: 'Bakery',
    name: 'Butter Croissant',
    desc: 'Baked fresh daily, 72-hour laminated dough, flaky, golden, perfect',
    price: '$4.50',
    tags: ['Baked Fresh'],
    calories: '310 kcal',
    emoji: '🥐',
  },
  {
    id: 6, category: 'Bakery',
    name: 'Cinnamon Roll',
    desc: 'Enriched dough, brown butter cinnamon filling, cream cheese glaze',
    price: '$5.50',
    tags: ['Fan Fave'],
    calories: '480 kcal',
    emoji: '🌀',
  },
  {
    id: 7, category: 'Bakery',
    name: 'Banana Bread',
    desc: 'Whole-grain banana bread, walnut, dark chocolate chips, served warm',
    price: '$5',
    tags: ['Vegan Option'],
    calories: '340 kcal',
    emoji: '🍌',
  },
  {
    id: 8, category: 'Bakery',
    name: 'Country Sourdough',
    desc: 'Long-fermented levain, crackly crust, open crumb — served by the slice',
    price: '$3.50',
    tags: ['House Bread'],
    calories: '220 kcal',
    emoji: '🍞',
  },

  // Sandwiches
  {
    id: 9, category: 'Sandwiches',
    name: 'The Club',
    desc: 'Smoked turkey, swiss, bacon, lettuce, tomato, dijonnaise on toasted sourdough',
    price: '$16',
    tags: ['Bestseller'],
    calories: '640 kcal',
    emoji: '🥪',
  },
  {
    id: 10, category: 'Sandwiches',
    name: 'Caprese Focaccia',
    desc: 'Fresh mozzarella, heirloom tomatoes, basil pesto, balsamic glaze, house focaccia',
    price: '$14',
    tags: ['Vegetarian'],
    calories: '520 kcal',
    emoji: '🍅',
  },
  {
    id: 11, category: 'Sandwiches',
    name: 'Crispy Chicken Brioche',
    desc: 'Fried chicken thigh, slaw, pickles, comeback sauce on a toasted brioche bun',
    price: '$17',
    tags: ['New'],
    calories: '710 kcal',
    emoji: '🍗',
  },

  // Salads & Bowls
  {
    id: 12, category: 'Salads & Bowls',
    name: 'Harvest Bowl',
    desc: 'Farro, roasted sweet potato, kale, pepitas, goat cheese, apple cider vinaigrette',
    price: '$15',
    tags: ['Vegetarian', 'Healthy'],
    calories: '490 kcal',
    emoji: '🥗',
  },
  {
    id: 13, category: 'Salads & Bowls',
    name: 'Green Goddess Bowl',
    desc: 'Quinoa, cucumber, edamame, snap peas, avocado, green goddess dressing',
    price: '$14',
    tags: ['Vegan', 'Healthy'],
    calories: '420 kcal',
    emoji: '🥬',
  },

  // Drinks
  {
    id: 14, category: 'Drinks',
    name: 'Flat White',
    desc: 'Double ristretto, silky microfoam — single origin beans from Honduras',
    price: '$5',
    tags: ['Coffee'],
    calories: '120 kcal',
    emoji: '☕',
  },
  {
    id: 15, category: 'Drinks',
    name: 'Matcha Latte',
    desc: 'Ceremonial grade matcha, oat milk, touch of vanilla, iced or hot',
    price: '$6',
    tags: ['Fan Fave'],
    calories: '180 kcal',
    emoji: '🍵',
  },
  {
    id: 16, category: 'Drinks',
    name: 'Fresh Squeezed OJ',
    desc: 'Valencia oranges, pressed to order — nothing added, nothing removed',
    price: '$5.50',
    tags: ['Fresh'],
    calories: '140 kcal',
    emoji: '🍊',
  },
];

// ── Gallery ─────────────────────────────────────────────────
export const galleryItems = [
  { id: 1, title: 'Morning Rush',       color: 'from-orange-100 to-amber-200',   span: 'col-span-2 row-span-2' },
  { id: 2, title: 'Fresh Croissants',   color: 'from-yellow-100 to-orange-100',  span: 'col-span-1 row-span-1' },
  { id: 3, title: 'The Sandwich Bar',   color: 'from-green-100 to-emerald-100',  span: 'col-span-1 row-span-1' },
  { id: 4, title: 'Coffee Corner',      color: 'from-amber-50 to-yellow-100',    span: 'col-span-1 row-span-2' },
  { id: 5, title: 'Community Table',    color: 'from-orange-50 to-red-100',      span: 'col-span-2 row-span-1' },
  { id: 6, title: 'Baking at Dawn',     color: 'from-yellow-50 to-amber-100',    span: 'col-span-1 row-span-1' },
];

// ── Locations ────────────────────────────────────────────────
export const locations = [
  { id: 1, area: 'Downtown',   address: '48 W 23rd St', city: 'New York, NY 10010', hours: 'Mon–Fri 7am–8pm · Sat–Sun 8am–9pm', phone: '(212) 555-0101' },
  { id: 2, area: 'Midtown',    address: '520 Lexington Ave', city: 'New York, NY 10022', hours: 'Mon–Fri 6:30am–7pm · Sat 8am–6pm', phone: '(212) 555-0102' },
  { id: 3, area: 'Brooklyn',   address: '160 Court St', city: 'Brooklyn, NY 11201', hours: 'Daily 7am–9pm', phone: '(718) 555-0103' },
  { id: 4, area: 'Williamsburg', address: '287 Bedford Ave', city: 'Brooklyn, NY 11211', hours: 'Daily 8am–10pm', phone: '(718) 555-0104' },
];

// ── Nav ──────────────────────────────────────────────────────
export const navLinks = [
  { label: 'Menu',      href: '#menu' },
  { label: 'About',     href: '#about' },
  { label: 'Locations', href: '#locations' },
  { label: 'Gallery',   href: '#gallery' },
];

// ── Marquee tickers ──────────────────────────────────────────
export const marqueeItems = [
  'Baked Fresh Daily',
  'Real Ingredients',
  'Open Late',
  'Eat Well, Feel Good',
  'Community First',
  'No Shortcuts, Ever',
  'Since 2008',
  'Locally Sourced',
];
