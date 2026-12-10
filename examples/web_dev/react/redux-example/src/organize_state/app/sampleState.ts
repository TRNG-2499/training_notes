/*
    A fully populated example of the state tree, so you can SEE the shape.

    Notice it's all plain objects, arrays, strings, and numbers, which is
    100% serializable. You could JSON.stringify() this with no data lost.
*/
import type { RootState } from './rootState';

export const sampleState: RootState = {
    auth: {
        user: { id: 'u1', displayName: 'Jordan' },
    },
    ui: {
        theme: 'dark',
    },
    products: {
        ids: ['p1', 'p2', 'p3'],
        entities: {
            p1: { id: 'p1', name: 'Mechanical Keyboard', price: 90, categoryId: 'c1' },
            p2: { id: 'p2', name: 'Wireless Mouse',      price: 25, categoryId: 'c1' },
            p3: { id: 'p3', name: 'USB-C Hub',           price: 40, categoryId: 'c2' }, 
        },
        status: 'succeeded',
        error: null,
    },
    cart: {
        // Just IDs and quantities, with no duplicated product data
        items: [
            { productId: 'p1', quantity: 1 },
            { productId: 'p2', quantity: 2 },
        ],
    },
};