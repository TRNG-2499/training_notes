/*
    Every event that can happen to the cart.
    Naming: 'domain/eventName', in the past tense, describing WHAT HAPPENED.
*/

// Step 1: one interface per action, with a string literal type
// i.e. `type: 'cart/itemAdded'` (not `type: string`) is what makes
// TypeScript's narrowing work later.
export interface ItemAddedAction {
    type: 'cart/itemAdded';
    payload: { productId: string };
}

export interface ItemQuantityDecreasedAction {
    type: 'cart/itemQuantityDecreased';
    payload: { productId: string };
}

export interface CartClearedAction {
    type: 'cart/cleared';
    // Here no payload is needed. The event itself says everything.
}

// Step 2: combine them into a DISCRIMINATED UNION.
// The `type` field is the "discriminant" that tells the members apart.
export type CartAction = ItemAddedAction | ItemQuantityDecreasedAction | CartClearedAction;

// Step 3: action creators, one per action.
// Each returns its SPECIFIC action interface (not the whole union),
// so callers get the most precise type possible.
export const itemAdded = (productId: string): ItemAddedAction => ({
    type: 'cart/itemAdded',
    payload: { productId },
});

export const itemQuantityDecreased = (productId: string): ItemQuantityDecreasedAction => ({
    type: 'cart/itemQuantityDecreased',
    payload: { productId },

    // Why `payload: { productId }` instead of `payload: productId`?
    // An object payload can grow later (e.g., adding `quantity`) without
    // changing the shape that every reducer and component already expects.
});

export const cartCleared = (): CartClearedAction => ({
    type: 'cart/cleared',
});

