import type { Product } from './productTypes';

/*
    The following showcases common action patterns related to
    asynchronous requests and payloads.
    
    The patterns are not required, but they are widely used in
    the Redux ecosystem and are worth knowing.

    The async trio for one request that is described as a series 
    of events.
        1. The request starts;
        2. then either succeeds; 
        3. or fails 
    
    The reducer can use these events to update the state accordingly.
*/
export interface PriceChangedAction {
    type: 'products/priceChanged';
    payload: { productId: string; newPrice: number };
}

// 1. The request started. The reducer sets status to 'loading'
export interface FetchStartedAction {
    type: 'products/fetchStarted';
}

// 2a. The request succeeded. The reducer normalizes the products
//     (using normalizeProducts) and sets status to 'succeeded'
export interface FetchSucceededAction {
    type: 'products/fetchSucceeded';
    payload: { products: Product[] }; // Raw array from the API
}

// 2b. The request failed. The reducer stores the message and sets 
//      status to 'failed'
export interface FetchFailedAction {
    type: 'products/fetchFailed';
    payload: { error: string };
}

export type ProductAction =
    | PriceChangedAction
    | FetchStartedAction
    | FetchSucceededAction
    | FetchFailedAction;

/* 
    Action creators. These functions will create the action 
    objects that are dispatched to the store.

    Note, Something still has to make the API call and dispatch
    these three actions at the right times. That's the job of 
    "thunks" (createAsyncThunk) or RxJS "epics". 
    
    Keep in mind that Actions only DESCRIBE what happened; they
    never do the work themselves.
*/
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
