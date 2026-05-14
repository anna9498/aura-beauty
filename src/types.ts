export enum View {
  LANDING = 'landing',
  HOME = 'home',
  CATEGORIES = 'categories',
  PRODUCT_DETAIL = 'product_detail',
  AR_TRYON = 'ar_tryon',
  CART = 'cart',
  CHECKOUT = 'checkout',
  COMMUNITY = 'community',
  PROFILE = 'profile',
  SKIN_ANALYSIS = 'skin_analysis',
  ORDERS = 'orders',
  VIDEO_DETAIL = 'video_detail',
  SETTINGS = 'settings',
  COUPONS = 'coupons',
  EDIT_PROFILE = 'edit_profile',
  TREND_DETAIL = 'trend_detail',
  HELP_CENTER = 'help_center',
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  birthday: string;
  avatar: string;
  level: string;
  points: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  size?: string;
  spec?: string;
}

export interface Category {
  id: string;
  name: string;
  productCount: number;
  image: string;
}

export interface CommunityPost {
  id: string;
  author: {
    name: string;
    level: string;
    avatar: string;
  };
  content: string;
  images: string[];
  likes: number;
  comments: number;
}
