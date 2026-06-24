export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  sellerId: string;
  description: string;
  location?: { lat: number; lng: number };
}

export interface Seller {
  id: string;
  name: string;
  logo: string;
  location: string;
  rating: number;
  description: string;
  coordinates: [number, number];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: number;
  isEncrypted: boolean;
}
