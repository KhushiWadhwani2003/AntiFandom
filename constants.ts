import { Product, Drop, User, Category } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex The Collector',
  points: 1250,
  rank: 'Lore Master'
};

export const CATEGORIES: Category[] = [
  {
    id: 'hollywood',
    name: 'Hollywood Movies',
    image: 'https://images.unsplash.com/photo-1535666669445-e8c15cd2e7a9?auto=format&fit=crop&q=80&w=800',
    description: 'Iconic props from the silver screen blockbusters.',
    subcategories: [
      { id: 'fantasy', name: 'Fantasy (Potter, LotR)' },
      { id: 'scifi', name: 'Sci-Fi (Star Wars, Dune)' },
      { id: 'horror', name: 'Horror (Conjuring, Scream)' }
    ]
  },
  {
    id: 'bollywood',
    name: 'Bollywood Movies',
    image: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?auto=format&fit=crop&q=80&w=800',
    description: 'Nostalgia and emotion from Indian cinema classics.',
    subcategories: [
      { id: 'cult', name: 'Cult Classics (Sholay, DDLJ)' },
      { id: 'contemporary', name: 'Contemporary Hits (Krrish, KGF)' },
      { id: 'bolly_horror', name: 'Horror / Thriller (Stree, Tumbbad)' }
    ]
  },
  {
    id: 'tv',
    name: 'TV Series',
    image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&q=80&w=800',
    description: 'Collectibles from top global and Indian TV shows.',
    subcategories: [
      { id: 'sitcoms', name: 'Sitcoms (Friends, Big Bang Theory)' },
      { id: 'tv_fantasy', name: 'Fantasy Drama (GoT, Witcher)' },
      { id: 'indian_web', name: 'Indian Web Series (Sacred Games, Mirzapur)' }
    ]
  },
  {
    id: 'anime',
    name: 'Anime & Manga',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=800',
    description: 'Gear from Shonen, Seinen and Studio Ghibli masterpieces.',
    subcategories: [
      { id: 'shonen', name: 'Shonen (Naruto, One Piece)' },
      { id: 'action', name: 'Action (AoT, JJK)' },
      { id: 'ghibli', name: 'Studio Ghibli' }
    ]
  },
  {
    id: 'gaming',
    name: 'Gaming Props',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    description: 'Loot from your favorite FPS, RPG and Battle Royales.',
    subcategories: [
      { id: 'fps', name: 'FPS (Valorant, CoD)' },
      { id: 'rpg', name: 'RPG (Elden Ring, Witcher)' },
      { id: 'battleroyale', name: 'Battle Royale (PUBG, Free Fire)' }
    ]
  },
  {
    id: 'books',
    name: 'Books & Fantasy',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=800',
    description: 'Artifacts from the literary worlds of Tolkien, Riordan and Lewis.',
    subcategories: [
      { id: 'tolkien', name: 'Tolkien Universe' },
      { id: 'percy', name: 'Percy Jackson' },
      { id: 'narnia', name: 'Narnia' }
    ]
  },
  {
    id: 'kpop',
    name: 'K-Pop & K-Drama',
    image: 'https://images.unsplash.com/photo-1622312682970-d85c8e348df8?auto=format&fit=crop&q=80&w=800',
    description: 'Lightsticks and iconic jewelry from the Hallyu wave.',
    subcategories: [
      { id: 'lightsticks', name: 'Lightsticks' },
      { id: 'kdrama_jewelry', name: 'K-Drama Jewelry' }
    ]
  },
  {
    id: 'superhero',
    name: 'Superhero Universe',
    image: 'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&q=80&w=800',
    description: 'High-grade replicas from Marvel and DC universes.',
    subcategories: [
      { id: 'marvel', name: 'Marvel' },
      { id: 'dc', name: 'DC' }
    ]
  },
  {
    id: 'mythology',
    name: 'Mythology & Epics',
    image: 'https://images.unsplash.com/photo-1599827552599-0f9b6101e300?auto=format&fit=crop&q=80&w=800',
    description: 'Divine weaponry and artifacts from Indian Epics.',
    subcategories: [
      { id: 'ramayana', name: 'Ramayana' },
      { id: 'mahabharata', name: 'Mahabharata' },
      { id: 'baahubali', name: 'Baahubali / Fiction' }
    ]
  },
  {
    id: 'decor',
    name: 'Home Decor',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800',
    description: 'Displays, miniatures and lights for your fandom shelf.',
    subcategories: [
      { id: 'stands', name: 'Weapon Stands' },
      { id: 'led', name: 'LED Signs' }
    ]
  }
];

export const MOCK_DROPS: Drop[] = [
  {
    id: 'd1',
    title: 'The Dark Saber Drop',
    productName: 'Mandalorian Darksaber (Beskar Edition)',
    releaseDate: new Date(Date.now() + 86400000 * 2).toISOString(), // 2 days from now
    image: 'https://images.unsplash.com/photo-1608346128025-1896b97a6fa7?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'd2',
    title: 'Ring of Power',
    productName: 'The One Ring (Gold Plated)',
    releaseDate: new Date(Date.now() + 86400000 * 5).toISOString(),
    image: 'https://images.unsplash.com/photo-1620336655052-b68d975392fb?auto=format&fit=crop&q=80&w=800',
  }
];

// Updated products mapped to the new categories
export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Elder Wand Replica',
    price: 85,
    image: 'https://images.unsplash.com/photo-1632266484284-a11d9e3a460a?auto=format&fit=crop&q=80&w=800',
    categoryId: 'hollywood',
    subcategoryId: 'fantasy',
    category: 'Hollywood Movies',
    description: 'The most powerful wand in existence. 15-inch Elder wood core with Thestral tail hair.',
    fandom: 'Wizarding World',
    isLimited: false,
    features: ['Hand-carved Resin', 'Ollivanders Box', 'Weight-balanced']
  },
  {
    id: 'p2',
    name: 'Stree Lantern (O Stree Kal Aana)',
    price: 45,
    image: 'https://images.unsplash.com/photo-1542663806-38d5f3088b9b?auto=format&fit=crop&q=80&w=800',
    categoryId: 'bollywood',
    subcategoryId: 'bolly_horror',
    category: 'Bollywood Movies',
    description: 'A screen-accurate metal lantern replica from the cult hit Stree. Includes LED flicker flame.',
    fandom: 'Stree',
    isLimited: true,
    editionSize: 2000,
    features: ['Metal Construction', 'Red Paint Finish', 'LED Candle Module']
  },
  {
    id: 'p3',
    name: 'Iron Throne Miniature',
    price: 120,
    image: 'https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?auto=format&fit=crop&q=80&w=800',
    categoryId: 'tv',
    subcategoryId: 'tv_fantasy',
    category: 'TV Series',
    description: '7-inch heavy resin replica of the Throne of Swords. The ultimate desk accessory.',
    fandom: 'Game of Thrones',
    isLimited: false,
    features: ['Hand-painted details', 'Weighted Base', 'Official HBO License']
  },
  {
    id: 'p4',
    name: 'Akatsuki Cloud Ring',
    price: 25,
    image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&q=80&w=800',
    categoryId: 'anime',
    subcategoryId: 'shonen',
    category: 'Anime & Manga',
    description: 'Sterling silver ring with the iconic red cloud enamel. Worn by Itachi.',
    fandom: 'Naruto Shippuden',
    isLimited: false,
    features: ['Sterling Silver 925', 'Enamel Inlay', 'Adjustable Size']
  },
  {
    id: 'p5',
    name: 'Valorant Reaver Knife (Prop)',
    price: 150,
    image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?auto=format&fit=crop&q=80&w=800',
    categoryId: 'gaming',
    subcategoryId: 'fps',
    category: 'Gaming Props',
    description: 'Non-sharp resin display replica of the Reaver Dagger. Features purple aura LED effect.',
    fandom: 'Valorant',
    isLimited: true,
    editionSize: 500,
    features: ['Internal LED', 'USB-C Rechargeable', 'Display Stand']
  },
  {
    id: 'p6',
    name: 'Captain America Shield (Metal)',
    price: 450,
    image: 'https://images.unsplash.com/photo-1624528146357-3f3579256247?auto=format&fit=crop&q=80&w=800',
    categoryId: 'superhero',
    subcategoryId: 'marvel',
    category: 'Superhero Universe',
    description: 'Full scale 1:1 Aluminum shield with premium leather straps. Movie accurate finish.',
    fandom: 'Marvel Universe',
    isLimited: false,
    features: ['Brushed Aluminum', 'Genuine Leather', '24 inch diameter']
  },
  {
    id: 'p7',
    name: 'Lord Rama\'s Bow (Miniature)',
    price: 80,
    image: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80&w=800',
    categoryId: 'mythology',
    subcategoryId: 'ramayana',
    category: 'Mythology',
    description: 'Intricately carved wooden miniature of the divine bow Kodanda. Gold leaf detailing.',
    fandom: 'Indian Epics',
    isLimited: true,
    editionSize: 108,
    features: ['Teak Wood', 'Gold Leaf', 'Velvet Display Box']
  },
  {
    id: 'p8',
    name: 'Friends Peephole Frame',
    price: 35,
    image: 'https://images.unsplash.com/photo-1533230635465-983df5eb56e6?auto=format&fit=crop&q=80&w=800',
    categoryId: 'tv',
    subcategoryId: 'sitcoms',
    category: 'TV Series',
    description: 'The iconic yellow frame from Monica’s door. Ready to hang.',
    fandom: 'F.R.I.E.N.D.S',
    isLimited: false,
    features: ['Resin Cast', 'Hand Painted', 'Mounting Hook']
  },
  {
    id: 'p9',
    name: 'Neon Genesis LED Sign',
    price: 110,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800',
    categoryId: 'decor',
    subcategoryId: 'led',
    category: 'Home Decor',
    description: 'NERV Logo LED neon sign. Red illumination with dimmer switch.',
    fandom: 'Neon Genesis Evangelion',
    isLimited: false,
    features: ['Acrylic Backing', 'Energy Efficient', 'Wall Mount Kit']
  }
];