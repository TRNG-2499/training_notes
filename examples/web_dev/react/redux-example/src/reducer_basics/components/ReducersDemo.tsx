/*
    This component demonstrates how a reducer works, without Redux. 
    It is a "live" demo of the cartReducer, but it does not use a
    Redux store. Instead, it uses React's built-in useReducer hool
    to run the reducer and show the state changes.

    useReducer(reducer, initialState) returns [state, dispatch]:
        state -> whatever the reducer most recently returned
        dispatch -> sends an action through the reducer

    We'll use this same reducer with a real Redux store soon. Note
    we'll require no changes to the reducers because they are just
    plain functions
*/
import { useReducer, useState } from 'react';
import type { RootState } from '../app/rootState';
import type { AppAction } from '../app/appAction';
import { describeAction } from '../app/appAction';
import { sampleState } from '../app/sampleState';
import type { CartState } from '../features/cart/cartTypes';
import { cartReducer, initialCartState } from '../features/cart/cartReducer';
import { itemAdded, itemQuantityDecreased, cartCleared } from '../features/cart/cartActions';
import { loggedOut } from '../features/auth/authActions';
import {
    selectCartLineItems,
    selectCartItemCount,
    selectCartTotal,
} from '../features/cart/cartSelectors';
import { ProductList } from './ProductList';
import { CartPanel } from './CartPanel';

// The same three products from before
const products = sampleState.products.ids.map((id) => sampleState.products.entities[id]);

export function ReducersDemo() {
    // The reducer in use: React calls cartReducer(currentCart, action)
    // every time we dispatch, and stores whatever it returns
    const [cart, dispatch] = useReducer(cartReducer, initialCartState);

    // Demo-only local state: the most recent "before -> action" pair
    const [lastStep, setLastStep] = useState<{ before: CartState; action: AppAction } | null>(null);

    const send = (action: AppAction) => {
        setLastStep({ before: cart, action }); // Remember the state BEFORE the action
        dispatch(action);                      // Run the reducer
    };

    // The selectors from expect a full RootState, so we plug the live
    // cart into the sample state. Redux stores will provide the full
    // state tree, but here we have to do it manually
    const state: RootState = { ...sampleState, cart };

    const preStyle = { background: '#f4f4f4', padding: 8, margin: 0, flex: 1 };

    return (
        <div style={{ fontFamily: 'sans-serif', padding: 16 }}>
            <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                <ProductList products={products} onAdd={(id) => send(itemAdded(id))} />
                <CartPanel
                    lineItems={selectCartLineItems(state)}
                    itemCount={selectCartItemCount(state)}
                    total={selectCartTotal(state)}
                    onAdd={(id) => send(itemAdded(id))}
                    onRemove={(id) => send(itemQuantityDecreased(id))}
                    onClear={() => send(cartCleared())}
                />
            </div>

            {/* An AUTH action that the CART reducer also responds to */}
            <button style={{ marginTop: 16 }} onClick={() => send(loggedOut())}>
                Log Out (the cart reducer empties the cart)
            </button>

            <h3>What the reducer just did</h3>
            {lastStep ? (
                <>
                    <p>
                        <strong>Action:</strong> {describeAction(lastStep.action)}
                    </p>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <pre style={preStyle}>{`Previous state\n${JSON.stringify(lastStep.before, null, 2)}`}</pre>
                        <pre style={preStyle}>{`Action\n${JSON.stringify(lastStep.action, null, 2)}`}</pre>
                        <span style={{ fontSize: 24 }}>→</span>
                        <pre style={preStyle}>{`Next state\n${JSON.stringify(cart, null, 2)}`}</pre>
                    </div>
                </>
            ) : (
                <p>Click a button to dispatch an action.</p>
            )}
        </div>
    );
}