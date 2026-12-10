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
}

export type CartAction = ItemAddedAction | ItemQuantityDecreasedAction | CartClearedAction;

export const itemAdded = (productId: string): ItemAddedAction => ({
    type: 'cart/itemAdded',
    payload: { productId },
});

export const itemQuantityDecreased = (productId: string): ItemQuantityDecreasedAction => ({
    type: 'cart/itemQuantityDecreased',
    payload: { productId },
});

export const cartCleared = (): CartClearedAction => ({
    type: 'cart/cleared',
});
