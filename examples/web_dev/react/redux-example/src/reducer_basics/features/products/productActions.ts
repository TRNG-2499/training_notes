import type { Product } from './productTypes';

export interface PriceChangedAction {
    type: 'products/priceChanged';
    payload: { productId: string; newPrice: number };
}

export interface FetchStartedAction {
    type: 'products/fetchStarted';
}

export interface FetchSucceededAction {
    type: 'products/fetchSucceeded';
    payload: { products: Product[] };
}

export interface FetchFailedAction {
    type: 'products/fetchFailed';
    payload: { error: string };
}

export type ProductAction =
    | PriceChangedAction
    | FetchStartedAction
    | FetchSucceededAction
    | FetchFailedAction;

export const priceChanged = (productId: string, newPrice: number): PriceChangedAction => ({
    type: 'products/priceChanged',
    payload: { productId, newPrice },
});

export const fetchStarted = (): FetchStartedAction => ({
    type: 'products/fetchStarted',
});

export const fetchSucceeded = (products: Product[]): FetchSucceededAction => ({
    type: 'products/fetchSucceeded',
    payload: { products },
});

export const fetchFailed = (error: string): FetchFailedAction => ({
    type: 'products/fetchFailed',
    payload: { error },
});
