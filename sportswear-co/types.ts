export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  brand?: string;
  badges?: ('New' | 'Best Seller' | 'Sale' | 'Made in USA' | 'Trending')[];
  colors: string[];
  sizes: string[];
  gender: 'Men' | 'Women' | 'Kids' | 'Unisex';
}

export interface FilterState {
  sportType: string[];
  size: string[];
  priceRange: string;
  gender: string[];
}

export type ViewState = 'home' | 'listing' | 'detail' | 'login' | 'register' | 'cart' | 'checkout' | 'profile';

export interface Review {
  id: string;
  userId?: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  helpful?: number;
}

export interface CartItem {
  id: string; // Composite ID: product_id + size + color
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export interface Wishlist {
  id: string;
  productId: string;
  product: Product;
  addedAt: string;
}

export interface Address {
  id: string;
  street: string;
  city: string;
  state?: string;
  zipCode?: string;
  country?: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  address: string;
  phoneNumber: string;
}

export interface UpdateProfileRequest {
  fullName: string;
  address: string;
  phoneNumber: string;
}

export interface CreateAddressRequest {
  street: string;
  city: string;
  state?: string;
  zipCode?: string;
  country?: string;
  isDefault: boolean;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}