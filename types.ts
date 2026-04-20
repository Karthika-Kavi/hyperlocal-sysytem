
export enum Role {
  CUSTOMER = 'CUSTOMER',
  MERCHANT = 'MERCHANT',
  ADMIN = 'ADMIN',
  DELIVERY = 'DELIVERY'
}

export enum Language {
  TAMIL = 'ta',
  ENGLISH = 'en',
  TELUGU = 'te',
  KANNADA = 'kn',
  MALAYALAM = 'ml'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  PREPARING = 'PREPARING',
  OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
  DELIVERED = 'DELIVERED',
  REJECTED = 'REJECTED'
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  inStock: boolean;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: OrderStatus;
  timestamp: string;
  address: string; // Drop-off address
  pickupAddress?: string; // Optional field for Pick & Drop
  prescriptionImage?: string; // Base64 image for emergency orders
  type: 'STORE' | 'PICKUP' | 'EMERGENCY';
}

export interface User {
  id: string;
  name: string;
  role: 'DELIVERY' | 'MERCHANT' | 'CUSTOMER';
  status: 'ACTIVE' | 'INACTIVE';
  rating: number;
}
