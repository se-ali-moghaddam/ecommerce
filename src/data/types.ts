export interface Product {
  id: string;
  name: string;
  category: string;
  categoryName: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: string[];
  sizes: string[];
  description: string;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  tagline: string;
  image: string;
  count: number;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  avatar: string;
  title: string;
  body: string;
  product?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}
