/*
    The cart refers to products by ID, it does not store copies.

    This way, if a product's price or name changes, the cart 
    automatically reflects that change.
*/
export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}