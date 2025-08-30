import api from '../axiosConfig';

export type Product = {
  _id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
};

type ProductsResponse = {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
}

export const fetchProducts = async (page: number = 1): Promise<ProductsResponse> => {
  try {
    const response = await api.get(`/products?page=${page}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch products:', error);
    throw error;
  }
};