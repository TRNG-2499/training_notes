/*
    The same online store as Topic 6, now running on Redux Toolkit.
    The component code barely changes: the only differences are where
    the action creators are imported from, and that loading products
    is now ONE dispatch of a thunk instead of a setTimeout in this file.

    Note: The store is still connected BY HAND with getState/subscribe.
    this will be replaced with React-Redux hooks - see redux_toolkit_hooks.
*/
import { useEffect, useState } from 'react';
import { store } from '../app/store';
import type { RootState } from '../app/rootState';
import {
    selectCartLineItems,
    selectCartItemCount,
    selectCartTotal,
} from '../features/cart/cartSelectors';
import { itemAdded, itemQuantityDecreased, cartCleared } from '../features/cart/cartSlice';
import { fetchProducts, priceChanged } from '../features/products/productSlice';
import { loggedIn, loggedOut } from '../features/auth/authSlice';
import { themeToggled } from '../features/ui/uiSlice';
import { ProductList } from './ProductList';
import { CartPanel } from './CartPanel';

export function ToolkitDemo() {
    const [state, setState] = useState<RootState>(store.getState());

    useEffect(() => {
        const unsubscribe = store.subscribe(() => setState(store.getState()));
        return unsubscribe;
    }, []);

    const { status, error, ids, entities } = state.products;
    const products = ids.map((id) => entities[id]);
    const mouse = entities['p2']; // Undefined until products are loaded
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
            {/* ---------- auth + ui slices ---------- */}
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

            {/* ---------- products slice + async thunk ---------- */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
                {/* One dispatch. The thunk dispatches pending -> fulfilled/rejected for us. */}
                <button onClick={() => store.dispatch(fetchProducts(false))} disabled={status === 'loading'}>
                    Load Products
                </button>
                <button onClick={() => store.dispatch(fetchProducts(true))} disabled={status === 'loading'}>
                    Load Products (simulate failure)
                </button>
                <span>Status: <code>{status}</code></span>
            </div>

            {status === 'idle' && <p>Click "Load Products" to fetch the catalog.</p>}
            {status === 'loading' && <p>Loading products…</p>}
            {status === 'failed' && <p style={{ color: 'crimson' }}>Error: {error}</p>}

            {status === 'succeeded' && (
                <>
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

                    {mouse && (
                        <button
                            style={{ marginTop: 16 }}
                            onClick={() =>
                                store.dispatch(priceChanged({ productId: 'p2', newPrice: mouse.price === 25 ? 20 : 25 }))
                            }
                        >
                            {mouse.price === 25 ? 'Put Wireless Mouse on sale ($20)' : 'End Wireless Mouse sale ($25)'}
                        </button>
                    )}
                </>
            )}

            <details style={{ marginTop: 16 }}>
                <summary>Show store.getState()</summary>
                <pre style={{ background: isDark ? '#333' : '#f4f4f4', padding: 12 }}>
                    {JSON.stringify(state, null, 2)}
                </pre>
            </details>
        </div>
    );
}
