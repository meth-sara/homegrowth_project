
import { Plant, MarketItem } from './types';

export const COLORS = {
  primary: '#16a34a',
  secondary: '#8d5524',
  bg: '#fbf7f4',
};

export const MOCK_PLANTS: Plant[] = [
  {
    id: '1',
    name: 'Cherry Tomatoes',
    type: 'Vegetable',
    health: 'Excellent',
    lastWatered: '2 hours ago',
    harvestDays: 12,
    imageUrl: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '2',
    name: 'Green Chilies',
    type: 'Spice',
    health: 'Good',
    lastWatered: 'Yesterday',
    harvestDays: 5,
    imageUrl: 'https://images.unsplash.com/photo-1597362153121-d13b1b63bb48?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '3',
    name: 'Sweet Basil',
    type: 'Herb',
    health: 'Fair',
    lastWatered: '3 days ago',
    harvestDays: 0,
    imageUrl: 'https://images.unsplash.com/photo-1618375531912-77ac36d4442a?auto=format&fit=crop&q=80&w=400',
  },
];

export const MOCK_MARKET: MarketItem[] = [
  {
    id: 'm1',
    title: '500g Fresh Spinach',
    price: 'Rs. 250',
    seller: 'Amara Perera',
    type: 'Buy',
    location: 'Nugegoda',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=400',
    isVerified: true,
  },
  {
    id: 'm2',
    title: 'Excess Thai Basil Seeds',
    seller: 'Sunil K.',
    type: 'Swap',
    location: 'Battaramulla',
    imageUrl: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&q=80&w=400',
    isVerified: true,
  },
  {
    id: 'm3',
    title: 'Home-grown Pumpkins',
    seller: 'Village Farm',
    type: 'Donate',
    location: 'Colombo 07',
    imageUrl: 'https://images.unsplash.com/photo-1506813561347-c94e68c9be29?auto=format&fit=crop&q=80&w=400',
    isVerified: false,
  },
];
