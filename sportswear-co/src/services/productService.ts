import axiosClient from '../api/axiosClient';
import { Product, PagedResult } from '../../types'; // Re-use existing types if compatible, or define new ones

// We might need to map Backend DTO to Frontend Type if they differ significantly.
// Backend ProductDto:
// Guid Id, string Name, string Description, decimal Price, ... List<string> Colors...

export interface ProductFilters {
    search?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    brand?: string;
    gender?: string;
    color?: string;
    size?: string;
    sortBy?: string;
    page?: number;
    pageSize?: number;
}

const productService = {
    getAll: (filters?: ProductFilters): Promise<PagedResult<Product>> => {
        // Axios handles query string construction automatically
        return axiosClient.get('/products', { params: filters });
    },
    getById: (id: string): Promise<Product> => {
        return axiosClient.get(`/products/${id}`);
    }
};

export default productService;
