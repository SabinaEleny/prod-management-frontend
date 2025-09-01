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

export const fetchProducts = async (): Promise<ProductsResponse> => {
  try {
    const response = await api.get('/products');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch products:', error);
    throw error;
  }
};

export const createProduct = async (productData: Omit<Product, '_id'>): Promise<Product> => {
  const response = await api.post('/products', productData);
  return response.data;
};

export const updateProduct = async (id: string, productData: Partial<Omit<Product, '_id'>>): Promise<Product> => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id: string): Promise<void> => {
  await api.delete(`/products/${id}`);
};