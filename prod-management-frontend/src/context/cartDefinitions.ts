import { createContext } from 'react';
import type { Product } from '../services/productService';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);