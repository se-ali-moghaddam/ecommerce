import type { Product, Category, Review } from './types';

export const categories: Category[] = [
  {
    id: 'fashion',
    name: 'Fashion',
    tagline: 'Couture & ready-to-wear',
    image:
      'https://images.pexels.com/photos/994605/pexels-photo-994605.jpeg?auto=compress&cs=tinysrgb&w=1200',
    count: 128,
  },
  {
    id: 'electronics',
    name: 'Electronics',
    tagline: 'Engineered for the connoisseur',
    image:
      'https://images.pexels.com/photos/799443/pexels-photo-799443.jpeg?auto=compress&cs=tinysrgb&w=1200',
    count: 64,
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    tagline: 'Objects of considered design',
    image:
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
    count: 92,
  },
  {
    id: 'accessories',
    name: 'Accessories',
    tagline: 'The finishing note',
    image:
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1200',
    count: 156,
  },
];

export const products: Product[] = [
  {
    id: 'aurora-wool-coat',
    name: 'Aurora Wool Coat',
    category: 'fashion',
    categoryName: 'Fashion',
    price: 1890,
    originalPrice: 2400,
    rating: 4.9,
    reviewCount: 214,
    images: [
      'https://images.pexels.com/photos/994605/pexels-photo-994605.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/2065200/pexels-photo-2065200.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/2010812/pexels-photo-2010812.jpeg?auto=compress&cs=tinysrgb&w=1000',
    ],
    colors: ['#1a1a1a', '#8b6f4e', '#d4c5b0'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Tailored from Italian merino wool, the Aurora coat drapes with architectural precision. A concealed placket and horn buttons speak to a restraint that rewards close attention.',
    badge: 'New',
  },
  {
    id: 'monolith-headphones',
    name: 'Monolith Headphones',
    category: 'electronics',
    categoryName: 'Electronics',
    price: 740,
    rating: 4.8,
    reviewCount: 389,
    images: [
      'https://images.pexels.com/photos/799443/pexels-photo-799443.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/374074/pexels-photo-374074.jpeg?auto=compress&cs=tinysrgb&w=1000',
    ],
    colors: ['#0c0c0f', '#d4af37', '#2e2e36'],
    sizes: ['One Size'],
    description:
      'Reference-grade acoustics housed in machined aluminium and nappa leather. 40-hour battery, adaptive noise cancellation, and a soundstage tuned by mastering engineers.',
    badge: 'Bestseller',
  },
  {
    id: 'lumiere-table-lamp',
    name: 'Lumière Table Lamp',
    category: 'lifestyle',
    categoryName: 'Lifestyle',
    price: 520,
    rating: 4.7,
    reviewCount: 128,
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/1099816/pexels-photo-1099816.jpeg?auto=compress&cs=tinysrgb&w=1000',
    ],
    colors: ['#d4af37', '#1a1a1a', '#8b6f4e'],
    sizes: ['Standard', 'Tall'],
    description:
      'A sculptural study in light. Hand-spun brass diffuses a warm 2700K glow through frosted alabaster — a quiet object that transforms the rooms it inhabits.',
  },
  {
    id: 'noir-leather-tote',
    name: 'Noir Leather Tote',
    category: 'accessories',
    categoryName: 'Accessories',
    price: 1290,
    originalPrice: 1550,
    rating: 5.0,
    reviewCount: 76,
    images: [
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/904350/pexels-photo-904350.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/1306248/pexels-photo-1306248.jpeg?auto=compress&cs=tinysrgb&w=1000',
    ],
    colors: ['#0c0c0f', '#8b6f4e', '#5a3a2a'],
    sizes: ['Medium', 'Large'],
    description:
      'Vegetable-tanned full-grain leather, saddle-stitched by a single artisan in Florence. The Noir tote softens over decades into a personal patina — an heirloom in motion.',
    badge: 'Limited',
  },
  {
    id: 'equinox-chronograph',
    name: 'Equinox Chronograph',
    category: 'accessories',
    categoryName: 'Accessories',
    price: 3200,
    rating: 4.9,
    reviewCount: 54,
    images: [
      'https://images.pexels.com/photos/9978722/pexels-photo-9978722.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/364822/rolex.jpg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=1000',
    ],
    colors: ['#d4af37', '#1a1a1a', '#c0c0c0'],
    sizes: ['40mm', '42mm'],
    description:
      'A Swiss automatic movement within a 904L steel case. The Equinox measures time the way a sculptor measures stone — with intention, and without apology.',
    badge: 'New',
  },
  {
    id: 'sable-cashmere-sweater',
    name: 'Sable Cashmere Sweater',
    category: 'fashion',
    categoryName: 'Fashion',
    price: 680,
    rating: 4.8,
    reviewCount: 301,
    images: [
      'https://images.pexels.com/photos/2065200/pexels-photo-2065200.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/2010812/pexels-photo-2010812.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/994605/pexels-photo-994605.jpeg?auto=compress&cs=tinysrgb&w=1000',
    ],
    colors: ['#d4c5b0', '#1a1a1a', '#8b6f4e'],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Two-ply Mongolian cashmere knit to a relaxed silhouette. The Sable sweater is the piece you reach for when the evening turns cool and the conversation turns long.',
  },
  {
    id: 'vapor-sunglasses',
    name: 'Vapor Sunglasses',
    category: 'accessories',
    categoryName: 'Accessories',
    price: 385,
    rating: 4.6,
    reviewCount: 192,
    images: [
      'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg?auto=compress&cs=tinysrgb&w=1000',
    ],
    colors: ['#0c0c0f', '#d4af37', '#2e2e36'],
    sizes: ['One Size'],
    description:
      'Hand-polished acetate frames with mineral glass lenses. The Vapor is cut for those who prefer to observe without being observed.',
    badge: 'Bestseller',
  },
  {
    id: 'atlas-ceramic-vase',
    name: 'Atlas Ceramic Vase',
    category: 'lifestyle',
    categoryName: 'Lifestyle',
    price: 290,
    rating: 4.7,
    reviewCount: 88,
    images: [
      'https://images.pexels.com/photos/1099816/pexels-photo-1099816.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=1000',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1000',
    ],
    colors: ['#d4c5b0', '#8b6f4e', '#1a1a1a'],
    sizes: ['Small', 'Medium', 'Large'],
    description:
      'Thrown by hand and glazed in a matte stone finish, each Atlas vase carries the fingerprints of its maker. No two are identical — that is the point.',
  },
];

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Isabelle Laurent',
    location: 'Paris, France',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
    title: 'A standard above the rest',
    body: 'Every detail — from the packaging to the stitching — communicates an obsession with craft. MAISON has become my first stop for anything I intend to keep for a long time.',
    product: 'Noir Leather Tote',
  },
  {
    id: 'r2',
    name: 'Marcus Chen',
    location: 'Singapore',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    title: 'Worth the wait',
    body: 'The Monolith headphones arrived in packaging that felt like unboxing a piece of art. The sound is exactly as described — reference grade. I have not touched my old pair since.',
    product: 'Monolith Headphones',
  },
  {
    id: 'r3',
    name: 'Sofia Almeida',
    location: 'Lisbon, Portugal',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200',
    title: 'Quiet luxury, done right',
    body: 'The Aurora coat fits like it was made for me. The wool is impossibly soft and the cut is timeless. This is what luxury should feel like — effortless, never loud.',
    product: 'Aurora Wool Coat',
  },
  {
    id: 'r4',
    name: 'James Whitfield',
    location: 'London, UK',
    rating: 4,
    avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=200',
    title: 'Exceptional service',
    body: 'A size exchange was handled within 48 hours with a handwritten note. The product is superb, but the service is what will bring me back. A rare combination.',
    product: 'Sable Cashmere Sweater',
  },
  {
    id: 'r5',
    name: 'Amara Okafor',
    location: 'Lagos, Nigeria',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=200',
    title: 'A new ritual',
    body: 'The Lumière lamp changed how my living room feels at night. Warm, sculptural, present. It is the first thing guests ask about now.',
    product: 'Lumière Table Lamp',
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(id: string, limit = 3): Product[] {
  const current = getProductById(id);
  if (!current) return products.slice(0, limit);
  return products.filter((p) => p.id !== id && p.category === current.category).slice(0, limit).length
    ? products.filter((p) => p.id !== id && p.category === current.category).slice(0, limit)
    : products.filter((p) => p.id !== id).slice(0, limit);
}
