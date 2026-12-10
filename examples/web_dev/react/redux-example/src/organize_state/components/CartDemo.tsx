/*
    A visual demo of the state shape showcases in this example.

    The state lives in ONE object shaped exactly like RootState:
    normalized products + a cart that refers to products BY ID.

    All derived data (line items, count, total) comes from selectors.

    NOTE: There's no Redux store yet. This uses React's useState
    so we can focus on the SHAPE of the state. The update functions
    below will be replaced by dispatched actions and reducers while
    the state will move into a real store.
*/
import { useState } from 'react';
import type { RootState } from '../app/rootState';
import { sampleState } from '../app/sampleState';
import {
  selectCartLineItems,
  selectCartItemCount,
  selectCartTotal,
} from '../features/cart/cartSelectors';
import { ProductList } from './ProductList';
import { CartPanel } from './CartPanel';

// Here we will start from 'sampleState', but with an EMPTY cart
const initialState: RootState = { ...sampleState, cart: { items: [] } };

export function CartDemo() {
    const [state, setState] = useState<RootState>(initialState);

    // Turn the normalized catalog back into an ordered array for display.
    // `ids` keeps the order; `entities` provides the details.
    const products = state.products.ids.map((id) => state.products.entities[id]);

    // Derived data is CALCULATED on every render. It is never stored.
    const lineItems = selectCartLineItems(state);
    const itemCount = selectCartItemCount(state);
    const total = selectCartTotal(state);

    // Each function builds a NEW state object rather than modifying the old one.
    const addToCart = (productId: string) => {
        setState((prev) => {
            const existing = prev.cart.items.find((item) => item.productId === productId);

            const items = existing
                ? // Already in the cart: copy the array, bump that item's quantity
                prev.cart.items.map((item) =>
                    item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
                )
                : // Not in the cart: add a new entry holding just the ID + quantity
                [...prev.cart.items, { productId, quantity: 1 }];

            return { ...prev, cart: { ...prev.cart, items } };
        });
    };

    const removeOneFromCart = (productId: string) => {
        setState((prev) => {
            const items = prev.cart.items
                .map((item) =>
                    item.productId === productId ? { ...item, quantity: item.quantity - 1 } : item
                )
                .filter((item) => item.quantity > 0); // Drop items that hit zero

            return { ...prev, cart: { ...prev.cart, items } };
        });
    };

    // Demonstrates NORMALIZATION: the price changes in ONE place (the
    // products table), and the cart's line totals and grand total update
    // automatically, because the cart only stores IDs.
    const toggleMouseSale = () => {
        setState((prev) => {
            const mouse = prev.products.entities['p2'];
            const newPrice = mouse.price === 25 ? 20 : 25;

            // Notice how many spreads it takes to update one nested value
            // immutably. Note that Redux Toolkit removes this boilerplate.
            return {
                ...prev,
                products: {
                    ...prev.products,
                    entities: {
                        ...prev.products.entities,
                        p2: { ...mouse, price: newPrice },
                    },
                },
            };
        });
    };

    const clearCart = () => {
        setState((prev) => ({ ...prev, cart: { items: [] } }));
    };

    // CartDemo passes data and callbacks DOWN as props. With only two
    // child components that's fine, but in a large app this becomes prop
    // drilling
    return (
        <div style={{ fontFamily: 'sans-serif', padding: 16 }}>
            <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                <ProductList products={products} onAdd={addToCart} />

                <CartPanel
                    lineItems={lineItems}
                    itemCount={itemCount}
                    total={total}
                    onAdd={addToCart}
                    onRemove={removeOneFromCart}
                    onClear={clearCart}
                />
            </div>

            <div style={{ marginTop: 16 }}>
                <button onClick={toggleMouseSale}>
                    {state.products.entities['p2'].price === 25
                        ? 'Put Wireless Mouse on sale ($20)'
                        : 'End Wireless Mouse sale ($25)'}
                </button>
            </div>

            {/* This shows the RAW cart state. Here you can see that the
            cart holds only IDs and quantities, with no product copies, no
          `total`, and no `itemCount`. */}
            <h3>Raw cart state</h3>
            <pre style={{ background: '#f4f4f4', padding: 12 }}>
                {JSON.stringify(state.cart, null, 2)}
            </pre>
        </div>
    );
}