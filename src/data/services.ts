export interface Service {
  id: string;
  name: string;
  emoji: string;
  price: number;
  category: string;
  description: string;
  duration: string;
}

export const services: Service[] = [
  // Dining Place
  { id: 'shine-dine', name: 'Shine & Dine', emoji: '🍽️', price: 49, category: 'Dining Place', description: 'Floor cleaning service', duration: '30 mins' },
  { id: 'table-tidy', name: 'Table Tidy', emoji: '🍽️', price: 29, category: 'Dining Place', description: 'Table cleaning service', duration: '15 mins' },
  { id: 'couch-care', name: 'Couch Care', emoji: '🍽️', price: 49, category: 'Dining Place', description: 'Sofa deep cleaning', duration: '45 mins' },
  { id: 'wash-wizard', name: 'Wash Wizard', emoji: '🍽️', price: 49, category: 'Dining Place', description: 'Washing machine cleaning', duration: '30 mins' },
  { id: 'royal-feast-reset', name: 'Royal Feast Reset', emoji: '🍽️', price: 99, category: 'Dining Place', description: 'Complete dining area cleaning', duration: '90 mins' },

  // Kitchen
  { id: 'sink-sparkle', name: 'Sink Sparkle', emoji: '🍳', price: 99, category: 'Kitchen', description: 'Sink & slab deep cleaning', duration: '45 mins' },
  { id: 'glow-above', name: 'Glow Above', emoji: '🍳', price: 39, category: 'Kitchen', description: 'Light & ceiling cleaning', duration: '30 mins' },
  { id: 'chimney-champ', name: 'Chimney Champ', emoji: '🍳', price: 149, category: 'Kitchen', description: 'Chimney deep cleaning', duration: '60 mins' },
  { id: 'heat-treat', name: 'Heat Treat', emoji: '🍳', price: 119, category: 'Kitchen', description: 'Microwave/Stove cleaning', duration: '45 mins' },
  { id: 'fridge-fresh-basic', name: 'Fridge Fresh (Basic)', emoji: '🍳', price: 99, category: 'Kitchen', description: 'Basic refrigerator cleaning', duration: '30 mins' },
  { id: 'deep-freeze-fresh', name: 'Deep Freeze Fresh (Pro)', emoji: '🍳', price: 149, category: 'Kitchen', description: 'Professional fridge deep clean', duration: '60 mins' },

  // Bathroom
  { id: 'throne-shine', name: 'Throne Shine', emoji: '🚿', price: 169, category: 'Bathroom', description: 'Toilet deep cleaning', duration: '45 mins' },
  { id: 'floor-flow', name: 'Floor & Flow', emoji: '🚿', price: 99, category: 'Bathroom', description: 'Floor & sink cleaning', duration: '30 mins' },
  { id: 'bright-breeze', name: 'Bright Breeze', emoji: '🚿', price: 299, category: 'Bathroom', description: 'Light & exhaust cleaning', duration: '90 mins' },

  // Balcony
  { id: 'balcony-bliss', name: 'Balcony Bliss', emoji: '🌿', price: 49, category: 'Balcony', description: 'Balcony floor cleaning', duration: '30 mins' },
  { id: 'grill-glow', name: 'Grill & Glow', emoji: '🌿', price: 49, category: 'Balcony', description: 'Grill cleaning service', duration: '30 mins' },

  // Rooms
  { id: 'ceiling-serenity', name: 'Ceiling Serenity', emoji: '🛏️', price: 69, category: 'Rooms', description: 'Walls & fan cleaning', duration: '45 mins' },
  { id: 'floor-flair', name: 'Floor Flair', emoji: '🛏️', price: 49, category: 'Rooms', description: 'Floor cleaning service', duration: '30 mins' },
  { id: 'clearview', name: 'ClearView', emoji: '🛏️', price: 29, category: 'Rooms', description: 'Window cleaning service', duration: '20 mins' },
  { id: 'bed-bliss', name: 'Bed Bliss', emoji: '🛏️', price: 49, category: 'Rooms', description: 'Bed cleaning service', duration: '30 mins' },
  { id: 'almirah-aura', name: 'Almirah Aura', emoji: '🛏️', price: 49, category: 'Rooms', description: 'Wardrobe cleaning', duration: '30 mins' },

  // Dog Walking
  { id: 'pup-patrol', name: 'Pup Patrol', emoji: '🐶', price: 199, category: 'Dog Walking', description: 'Single dog walking service', duration: '30 mins' },
  { id: 'double-trouble', name: 'Double Trouble Walk', emoji: '🐶🐶', price: 349, category: 'Dog Walking', description: 'Two dogs walking service', duration: '30 mins' },

  // Combos
  { id: '1bhk-glow', name: '1 BHK Glow Pack', emoji: '🎁', price: 1559, category: 'Combos', description: 'Complete 1BHK cleaning', duration: '3-4 hours' },
  { id: '2bhk-shine', name: '2 BHK Shine Pack', emoji: '🎁', price: 2199, category: 'Combos', description: 'Complete 2BHK cleaning', duration: '4-5 hours' },
  { id: '3bhk-royal', name: '3 BHK Royal Pack', emoji: '🎁', price: 2699, category: 'Combos', description: 'Complete 3BHK cleaning', duration: '5-6 hours' },
];

export const categories = [
  'All',
  'Dining Place',
  'Kitchen',
  'Bathroom',
  'Balcony',
  'Rooms',
  'Dog Walking',
  'Combos'
];