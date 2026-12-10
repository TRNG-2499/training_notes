/*
    BONUS EXAMPLE: MEMOIZED SELECTORS

    This is a helpful performance feature, but NOT something you're
    expected to know right now. Everything in the core examples works
    without it. Read this if you're curious about how to keep components
    from re-rendering more often than they need to.

    WHAT IS MEMOIZATION?
        Memoization is a programming technique that remembers the result of 
        a function call based on its inputs. If the function is called again
        with the same inputs, it returns the cached result instead of 
        recalculating it.

    HOW DOES IT WORK HERE?
    1. useSelector decides whether to re-render by comparing the new
        result with the previous one using `===` (REFERENCE equality).

    2. Two DIFFERENT arrays are never `===`, even with identical contents:
        [1, 2] === [1, 2]   // false

    3. So any selector that BUILDS an array or object (map, filter,
        flatMap, { ... }) returns a "new" value on every call. If it's
        passed to useSelector, the component re-renders after EVERY
        dispatch in the app, even unrelated ones like a theme toggle.

    4. MEMOIZATION fixes this: With memoization, we remember the inputs 
        and the result. If the inputs haven't changed, return the SAME
        cached result (same reference) instead of calculating a new one.

    5. createSelector(inputSelectors, resultFunction) builds a
        memoized selector:
            inputSelectors: simple reads from state (cheap, return
                existing references)
            resultFunction: receives the input values and calculates
                the derived data. It only runs when an input has changed.
*/
import { createSelector } from '@reduxjs/toolkit';
import { selectProductIds, selectProductEntities } from '../features/products/productSelectors';
import { selectCartItems, type CartLineItem } from '../features/cart/cartSelectors';

// Product list: recalculates only when the ids OR entities change
export const selectAllProducts = createSelector(
    [selectProductIds, selectProductEntities], // Input selectors
    (ids, entities) => ids.map((id) => entities[id]) // Result function
);

// Cart line items: recalculates only when the cart items OR the
// product entities change. A theme toggle returns the cached array.
export const selectCartLineItems = createSelector(
    [selectCartItems, selectProductEntities],
    (items, entities): CartLineItem[] =>
        items.flatMap((item) => {
            const product = entities[item.productId];
            if (!product) return [];
            return [{ product, quantity: item.quantity, lineTotal: product.price * item.quantity }];
        })
);

// Memoized selectors can use OTHER memoized selectors as inputs.
// This only recalculates when the line items array changes.
export const selectCartTotal = createSelector([selectCartLineItems], (lines) =>
    lines.reduce((sum, line) => sum + line.lineTotal, 0)
);

/* USING THEM IN A COMPONENT

    The calculations in ProductCatalog.tsx and Cart.tsx could be
    replaced with:
        const products  = useAppSelector(selectAllProducts);
        const lineItems = useAppSelector(selectCartLineItems);
        const total     = useAppSelector(selectCartTotal);

    The logic now lives in ONE reusable place instead of inside a
    component, and it only reruns when its inputs change.

    NOTE: In a real project, these would live in each feature's
    selectors file and replace the non-memoized versions, keeping the
    same names. They're in a separate file here because this is bonus
    material.
*/

/*
    BEST PRACTICES
    
    Memoize only when the selector BUILDS a new array or object.
        Direct reads (state.products.status) and primitives (numbers,
        strings, booleans) already compare correctly with `===`.

    Keep input selectors SIMPLE: just read and return existing values.
        An input selector like (state) => state.cart.items.map(...)
        returns a new array every time, so the memoized selector
        ALWAYS recalculates and memoization is defeated.

    Keep the result function PURE, and never mutate its inputs.
        WRONG: (items) => items.sort(...)        // sort() mutates the store's array!
        RIGHT: (items) => [...items].sort(...)   // copy first, then sort

    Define selectors at the MODULE level (outside components).
        Calling createSelector INSIDE a component body creates a new
        selector, with an empty cache, on every render - which you should avoid.

    Don't wrap a direct read in createSelector:
        WRONG: createSelector([selectCartItems], (items) => items)
        This adds overhead and no benefit, and Redux Toolkit warns about
        this pattern in development.
    
    Optimize when there's a reason to. A few extra re-renders in a
        small component are usually harmless. Reach for memoization when
        a calculation is expensive or a component re-renders noticeably often.
*/
