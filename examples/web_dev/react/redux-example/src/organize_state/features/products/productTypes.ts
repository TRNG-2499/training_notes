/*
    The product catalog, stored in NORMALIZED form
*/
export interface Product {
  id: string;
  name: string;
  price: number;
  categoryId: string; // A reference by ID, not a nested category object
}

// Best practice: a single status field for async work.
// Only one of these values can be true at a time, so "loading AND failed"
// is impossible to represent.
export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface ProductsState {
  ids: string[];                     // Preserves display order: ['p1', 'p2', ...]
  entities: Record<string, Product>; // Instant lookup by ID: entities['p1']
  status: RequestStatus;
  error: string | null;              // A message string, not an Error object
                                     // (Error objects aren't serializable)
}