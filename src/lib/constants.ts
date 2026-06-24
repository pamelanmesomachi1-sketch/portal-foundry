import { Product, Seller } from '../types';

export const CATEGORIES = [
  'Fashion',
  'Health & Beauty',
  'Electronics',
  'Home & Office',
  'Computing',
  'Groceries',
  'Baby Products',
  'Automobile',
];

export const MOCK_SELLERS: Seller[] = [
  {
    id: 's1',
    name: 'Fashion Hub',
    logo: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=100&h=100&fit=crop',
    location: 'Lagos, Nigeria',
    rating: 4.8,
    description: 'Premier destination for trendy fashion.',
    coordinates: [6.5244, 3.3792],
  },
  {
    id: 's2',
    name: 'Health & Glow',
    logo: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=100&h=100&fit=crop',
    location: 'Abuja, Nigeria',
    rating: 4.5,
    description: 'Your skin deserves the best care.',
    coordinates: [9.0579, 7.4951],
  },
  {
    id: 's3',
    name: 'Tech World',
    logo: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=100&h=100&fit=crop',
    location: 'Johannesburg, South Africa',
    rating: 4.9,
    description: 'Leading electronics and gadgets seller.',
    coordinates: [-26.2041, 28.0473],
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Designer Summer Dress',
    price: 45.99,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4d2aaa21-696a-44b0-8f08-d78783c8fea6/category-fashion-1a250911-1782340998686.webp',
    category: 'Fashion',
    rating: 4.5,
    reviews: 120,
    sellerId: 's1',
    description: 'Beautiful lightweight summer dress perfect for any occasion.',
    location: { lat: 6.5244, lng: 3.3792 },
  },
  {
    id: 'p2',
    name: 'Organic Face Serum',
    price: 29.99,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4d2aaa21-696a-44b0-8f08-d78783c8fea6/category-health-95686cf1-1782340999346.webp',
    category: 'Health & Beauty',
    rating: 4.2,
    reviews: 85,
    sellerId: 's2',
    description: 'Natural ingredients to give your face a healthy glow.',
    location: { lat: 9.0579, lng: 7.4951 },
  },
  {
    id: 'p3',
    name: 'Wireless Noise Cancelling Headphones',
    price: 199.99,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4d2aaa21-696a-44b0-8f08-d78783c8fea6/category-electronics-af399dff-1782340998398.webp',
    category: 'Electronics',
    rating: 4.9,
    reviews: 350,
    sellerId: 's3',
    description: 'High-quality sound with advanced noise-cancelling technology.',
    location: { lat: -26.2041, lng: 28.0473 },
  },
];
