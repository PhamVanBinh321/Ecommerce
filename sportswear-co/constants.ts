import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Nike Air Zoom Pegasus 40',
    brand: 'Nike',
    category: 'Running',
    price: 130.00,
    rating: 4.8,
    reviews: 1250,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    badges: ['Best Seller'],
    colors: ['bg-white', 'bg-black', 'bg-green-500'],
    sizes: ['7', '8', '8.5', '9', '9.5', '10', '11'],
    gender: 'Men'
  },
  {
    id: '2',
    name: 'Adidas Ultraboost Light',
    brand: 'Adidas',
    category: 'Running',
    price: 190.00,
    rating: 4.7,
    reviews: 980,
    image: 'https://images.unsplash.com/photo-1587563871167-1ee79736a4c7?auto=format&fit=crop&q=80&w=800',
    badges: ['New'],
    colors: ['bg-white', 'bg-gray-800'],
    sizes: ['8', '9', '10', '11', '12'],
    gender: 'Women'
  },
  {
    id: '3',
    name: 'Puma Velocity Nitro 2',
    brand: 'Puma',
    category: 'Running',
    price: 120.00,
    rating: 4.6,
    reviews: 450,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800',
    colors: ['bg-orange-500', 'bg-black'],
    sizes: ['7', '8', '9', '10'],
    gender: 'Men'
  },
  {
    id: '4',
    name: 'Nike LeBron XX',
    brand: 'Nike',
    category: 'Basketball',
    price: 200.00,
    rating: 4.9,
    reviews: 890,
    image: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800',
    badges: ['Sale'],
    originalPrice: 220.00,
    colors: ['bg-purple-600', 'bg-yellow-400'],
    sizes: ['8', '9', '10', '11', '12', '13'],
    gender: 'Men'
  },
  {
    id: '5',
    name: 'Air Jordan 1 Mid',
    brand: 'Jordan',
    category: 'Lifestyle',
    price: 125.00,
    rating: 4.8,
    reviews: 3400,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
    badges: ['Best Seller'],
    colors: ['bg-red-600', 'bg-white', 'bg-black'],
    sizes: ['6', '7', '8', '9', '10', '11'],
    gender: 'Kids'
  },
  {
    id: '6',
    name: 'Saucony Endorphin Speed 3',
    brand: 'Saucony',
    category: 'Running',
    price: 170.00,
    rating: 4.9,
    reviews: 320,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800',
    colors: ['bg-blue-400', 'bg-pink-400'],
    sizes: ['8', '9', '9.5', '10'],
    gender: 'Women'
  },
  {
    id: '7',
    name: 'Vans Old Skool',
    brand: 'Vans',
    category: 'Lifestyle',
    price: 70.00,
    rating: 4.7,
    reviews: 5600,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800',
    colors: ['bg-black', 'bg-blue-900'],
    sizes: ['5', '6', '7', '8', '9', '10', '11'],
    gender: 'Unisex'
  },
  {
    id: '8',
    name: 'Under Armour Curry Flow 10',
    brand: 'Under Armour',
    category: 'Basketball',
    price: 160.00,
    rating: 4.5,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1579338559194-a162d844a5ca?auto=format&fit=crop&q=80&w=800',
    badges: ['New'],
    colors: ['bg-blue-500', 'bg-yellow-300'],
    sizes: ['8.5', '9', '10', '11', '12'],
    gender: 'Men'
  },
  {
    id: '9',
    name: 'Reebok Nano X3',
    brand: 'Reebok',
    category: 'Training',
    price: 140.00,
    rating: 4.6,
    reviews: 150,
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
    colors: ['bg-black', 'bg-gray-400'],
    sizes: ['7', '8', '9', '10', '11'],
    gender: 'Women'
  },
  {
    id: '10',
    name: 'Converse Chuck 70',
    brand: 'Converse',
    category: 'Lifestyle',
    price: 90.00,
    "rating": 4.8,
    "reviews": 4100,
    image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=800',
    colors: ['bg-black', 'bg-white', 'bg-red-500'],
    sizes: ['4', '5', '6', '7', '8', '9', '10', '11'],
    gender: 'Unisex'
  },
  {
    id: '11',
    name: 'New Balance 990v6',
    brand: 'New Balance',
    category: 'Lifestyle',
    price: 200.00,
    rating: 4.8,
    reviews: 670,
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=800',
    badges: ['Made in USA'],
    colors: ['bg-gray-400', 'bg-black'],
    sizes: ['8', '9', '10', '11', '12'],
    gender: 'Men'
  },
  {
    id: '12',
    name: 'Nike Metcon 9',
    brand: 'Nike',
    category: 'Training',
    price: 150.00,
    rating: 4.7,
    reviews: 540,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800',
    colors: ['bg-black', 'bg-red-600'],
    sizes: ['7', '8', '9', '9.5', '10', '11'],
    gender: 'Men'
  },
  {
    id: '13',
    name: 'Adidas Samba OG',
    brand: 'Adidas',
    category: 'Lifestyle',
    price: 100.00,
    rating: 4.6,
    reviews: 2200,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800',
    badges: ['Trending'],
    colors: ['bg-white', 'bg-black'],
    sizes: ['6', '7', '8', '9', '10'],
    gender: 'Women'
  }
];

export const CATEGORIES = [
  { id: 'running', name: 'Running', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800' },
  { id: 'basketball', name: 'Basketball', image: 'https://images.unsplash.com/photo-1579338559194-a162d844a5ca?auto=format&fit=crop&q=80&w=800' },
  { id: 'training', name: 'Training', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800' },
  { id: 'lifestyle', name: 'Lifestyle', image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=800' }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: 'u1',
    userName: 'Jordan M.',
    rating: 5,
    date: '2023-10-15',
    comment: 'Absolutely love these! The cushioning is incredible for long runs. I managed to shave 30 seconds off my mile time.',
    helpful: 24
  },
  {
    id: 'r2',
    userId: 'u2',
    userName: 'Sarah K.',
    rating: 4,
    date: '2023-09-28',
    comment: 'Great fit and very stylish. Ordered a half size up as recommended and they fit perfectly. Deducted one star because shipping took a bit longer than expected.',
    helpful: 12
  },
  {
    id: 'r3',
    userId: 'u3',
    userName: 'Mike T.',
    rating: 5,
    date: '2023-11-02',
    comment: 'Best basketball shoes I have ever owned. The grip on the court is unmatched.',
    helpful: 8
  },
  {
    id: 'r4',
    userId: 'u4',
    userName: 'Emily R.',
    rating: 3,
    date: '2023-08-10',
    comment: 'They look good but are a bit narrow for my wide feet. Might need to break them in more.',
    helpful: 5
  }
];