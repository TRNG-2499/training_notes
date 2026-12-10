/*
    The full online store running on the REAL Redux store.
    The component connects to the store manually with the three store methods:
        1. store.getState() -> read the current state
        2. store.dispatch() -> send actions (the only way to change state)
        3. store.subscribe() -> re-render after every dispatch

    Later we'll use React-Redux's hooks (useSelector, useDispatch) to replace
    all of this manual wiring, but they use these same methods under the hood.
*/
import { useEffect, useState } from 'react';
import { store } from '../app/store';
import type { RootState } from '../app/rootState';
import { sampleState } from '../app/sampleState';
import {
    selectCartLineItems,
    selectCartItemCount,
    selectCartTotal,
} from '../features/cart/cartSelectors';
import { itemAdded, itemQuantityDecreased, cartCleared } from '../features/cart/cartActions';
import { fetchStarted, fetchSucceeded, fetchFailed } from '../features/products/productActions';
import { loggedIn, loggedOut } from '../features/auth/authActions';
import { themeToggled } from '../features/ui/uiActions';
import { ProductList } from './ProductList';
import { CartPanel } from './CartPanel';

// The products a pretend API will "return"
const fakeApiProducts = sampleState.products.ids.map((id) => sampleState.products.entities[id]);

export function StoreDemo() {
    // READ: start with whatever is in the store right now
    const [state, setState] = useState<RootState>(store.getState());

    // Demo-only: count how many times the store has notified this component
    const [notifications, setNotifications] = useState(0);

    useEffect(() => {
        // SUBSCRIBE: after every dispatch, copy the latest state into the
        // component, which triggers a re-render
        const unsubscribe = store.subscribe(() => {
            setState(store.getState());
            setNotifications((count) => count + 1);
        });

        // Unsubscribe when the component unmounts
        return unsubscribe;
    }, []);

    // WRITE: dispatch actions. The async "API call" lives in the event
    // handler, not the reducer. (In Topic 7, a thunk handles this.)
    const loadProducts = (shouldFail: boolean) => {
        store.dispatch(fetchStarted());
        setTimeout(() => {
            store.dispatch(
                shouldFail ? fetchFailed('Server unavailable (simulated)') : fetchSucceeded(fakeApiProducts)
            );
        }, 1000);
    };

    // TypeScript safety: store.dispatch only accepts AppAction.
    //    store.dispatch({ type: 'cart/itemAded' }) would be a COMPILE error.
    const { status, error, ids, entities } = state.products;
    const products = ids.map((id) => entities[id]);
    const isDark = state.ui.theme === 'dark';

    return (
        <div
            style={{
                fontFamily: 'sans-serif',
                padding: 16,
                minHeight: '100vh',
                background: isDark ? '#222' : '#fff',
                color: isDark ? '#eee' : '#111',
            }}
        >
            <p>
                Store notifications received: <strong>{notifications}</strong> (one per dispatch).
            </p>

            {/* auth + ui */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
                {state.auth.user ? (
                    <>
                        <span>Signed in as <strong>{state.auth.user.displayName}</strong></span>
                        <button onClick={() => store.dispatch(loggedOut())}>Log Out (also empties cart)</button>
                    </>
                ) : (
                    <button onClick={() => store.dispatch(loggedIn({ id: 'u1', displayName: 'Jordan' }))}>
                        Log In
                    </button>
                )}
                <button onClick={() => store.dispatch(themeToggled())}>
                    Switch to {isDark ? 'light' : 'dark'} theme
                </button>
            </div>

            {/* products */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
                <button onClick={() => loadProducts(false)} disabled={status === 'loading'}>
                    Load Products
                </button>
                <button onClick={() => loadProducts(true)} disabled={status === 'loading'}>
                    Load Products (simulate failure)
                </button>
                <span>Status: <code>{status}</code></span>
            </div>

            {status === 'idle' && <p>Click "Load Products" to fetch the catalog.</p>}
            {status === 'loading' && <p>Loading products…</p>}
            {status === 'failed' && <p style={{ color: 'crimson' }}>Error: {error}</p>}

            {status === 'succeeded' && (
                <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                    <ProductList products={products} onAdd={(id) => store.dispatch(itemAdded(id))} />
                    <CartPanel
                        lineItems={selectCartLineItems(state)}
                        itemCount={selectCartItemCount(state)}
                        total={selectCartTotal(state)}
                        onAdd={(id) => store.dispatch(itemAdded(id))}
                        onRemove={(id) => store.dispatch(itemQuantityDecreased(id))}
                        onClear={() => store.dispatch(cartCleared())}
                    />
                </div>
            )}

            {/* the whole state tree, straight from getState() */}
            <details style={{ marginTop: 16 }}>
                <summary>Show store.getState()</summary>
                <pre style={{ background: isDark ? '#333' : '#f4f4f4', padding: 12 }}>
                    {JSON.stringify(state, null, 2)}
                </pre>
            </details>
        </div>
    );
}