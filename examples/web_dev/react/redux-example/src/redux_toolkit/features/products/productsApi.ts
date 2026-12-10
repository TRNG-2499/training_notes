import type { Product } from './productTypes';

/*
    A FAKE API that takes 1 second to respond. 
    
    In a real app, this would be a fetch or axios get call to a
    REST API or your backend
*/

// The same three products used throughout these notes
const fakeProducts: Product[] = [
    { id: 'p1', name: 'Mechanical Keyboard', price: 90, categoryId: 'c1' },
    { id: 'p2', name: 'Wireless Mouse', price: 25, categoryId: 'c1' },
    { id: 'p3', name: 'USB-C Hub', price: 40, categoryId: 'c2' },
];

export function fetchProductsFromApi(shouldFail: boolean): Promise<Product[]> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error('Server unavailable (simulated)'));
            } else {
                resolve(fakeProducts);
            }
        }, 1000);
    });
}

// A real version might look like:
//   const response = await fetch('/api/products');
//   if (!response.ok) throw new Error(`Request failed: ${response.status}`);
//   return response.json();