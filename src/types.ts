export type CategoryType = 'All' | 'Fruits' | 'Vegetables' | 'Herbs & Spices' | 'Exotics' | 'Offers';

export interface Product {
  id: string;
  name: string;
  category: 'Fruits' | 'Vegetables' | 'Herbs & Spices' | 'Exotics';
  price: number; // in Rs
  originalPrice?: number; // for discounts
  unit: string; // e.g., 'kg', 'dozen', '500g', 'pack', 'piece'
  image: string;
  emoji: string;
  isOrganic?: boolean;
  inStock: boolean;
  badge?: string; // e.g. "Best Seller", "Fresh Today", "15% OFF"
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number; // multiplier of unit
  selectedUnit?: string;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  landmark?: string;
  deliverySlot: string;
  paymentMethod: 'Cash on Delivery' | 'Online / Bank Transfer' | 'EasyPaisa / JazzCash / UPI';
  notes?: string;
}

export interface StoreSettings {
  storeName: string;
  phoneCountryCode: string;
  whatsappNumber: string;
  currencySymbol: string;
  currencyCode: string;
  minOrderForFreeDelivery: number;
  deliveryFee: number;
  welcomeNote: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: CartItem[];
  customerDetails: CustomerDetails;
  totalAmount: number;
  discountAmount: number;
  deliveryFee: number;
  finalTotal: number;
  status: 'Pending WhatsApp' | 'Placed' | 'Delivered';
}
