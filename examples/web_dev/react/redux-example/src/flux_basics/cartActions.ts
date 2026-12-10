export interface CartItem {
  id: number;
  name: string;
  price: number;
}

// A discriminated union: TypeScript can narrow the payload type
// based on the value of `type`. (i.e. if action.type === 'cart/itemAdded',
// then payload is a CartItem object)
export type CartAction =
  | { type: 'cart/itemAdded'; payload: CartItem } // The payload can be based on a previously defined interface...
  | { type: 'cart/itemRemoved'; payload: { id: number } };  // ...or it can be an inline type definition

// Action creators: small helper functions that build action objects.
// They prevent typos in `type` strings and keep payloads consistent.
export const itemAdded = (item: CartItem): CartAction => ({
  type: 'cart/itemAdded',
  payload: item,
});

export const itemRemoved = (id: number): CartAction => ({
  type: 'cart/itemRemoved',
  payload: { id },
});