import api from '../axiosConfig';
import type { CartItem } from '../context/cartDefinitions';
import type { Product } from './productService';
import type { User } from '../authentification/authService';

interface OrderPayload {
  products: {
    id: string;
    quantity: number;
  }[];
}

export interface Order {
  _id: string;
  user: User | string;
  productsPurchased: {
    product: Product | string;
    quantity: number;
    _id: string;
  }[];
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export const createOrder = async (cartItems: CartItem[]): Promise<Order> => {
  const payload: OrderPayload = {
    products: cartItems.map(item => ({
      id: item.product._id,
      quantity: item.quantity
    }))
  };
  try {
    const response = await api.post('/orders', payload);
    return response.data;
  } catch (error) {
    console.error('Failed to create order:', error);
    throw error;
  }
};

export const fetchUserOrders = async (): Promise<Order[]> => {
  try {
    const response = await api.get('/orders');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch user orders:', error);
    throw error;
  }
};