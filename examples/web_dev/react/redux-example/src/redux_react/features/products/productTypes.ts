export interface Product {
    id: string;
    name: string;
    price: number;
    categoryId: string;
}

export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface ProductsState {
    ids: string[];
    entities: Record<string, Product>;
    status: RequestStatus;
    error: string | null;
}