
import type { Product } from '../types/product';


export function filterProducts(
    products: Product[],
    searchQuery: string,
    category: string, 
    
): Product[] {
    return products.filter((product) => {
        const newSearch = product.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
    
        const searchCategory = category === 'All Categories' || product.category === category;
    
        return newSearch && searchCategory;
      });
    }