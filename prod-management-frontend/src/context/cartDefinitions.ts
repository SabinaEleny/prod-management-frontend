import { createContext } from 'react';
import type { Product } from '../services/productService';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartContextType {
  cartItems: CartItem[];
  isCartOpen: boolean;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  openCart: () => void;
  closeCart: () => void;
  cartTotal: number;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);