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
        console.error('Error fetching products:', error);
        throw error;
    }
};