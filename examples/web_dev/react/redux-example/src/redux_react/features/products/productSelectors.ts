import type { RootState } from '../../app/rootState';

/*
    Simple selectors for the products slice. Each one reads a value
    straight from state and returns an existing reference (or a 
    primitive), so useSelector can compare results correctly.

    Note: see the 'src/redux_react/bonus/memoizedSelectors.ts' file 
    for an example of selectors that calculate derived arrays efficiently
    using memoization.
*/
export const selectProductIds = (state: RootState) => state.products.ids;
export const selectProductEntities = (state: RootState) => state.products.entities;
export const selectProductsStatus = (state: RootState) => state.products.status;
export const selectProductsError = (state: RootState) => state.products.error;
