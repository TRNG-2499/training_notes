/*
    This Example showcases our actions through creators.

    The buttons on this page create actions and display 
    them in a log.
    
    Note: Nothing here changes any app state. There's no
    store or reducer yet. This just shows that an action
    is just a plain object that DESCRIBES an event.
*/
import { useState } from 'react';
import { describeAction, type AppAction } from '../app/appAction';
import { sampleState } from '../app/sampleState';
import { itemAdded, itemQuantityDecreased, cartCleared } from '../features/cart/cartActions';
import {
    priceChanged,
    fetchStarted,
    fetchSucceeded,
    fetchFailed,
} from '../features/products/productActions';
import { loggedIn, loggedOut } from '../features/auth/authActions';

// Reuse the three products from sampleState as the "API response"
const sampleProducts = sampleState.products.ids.map((id) => sampleState.products.entities[id]);

export function ActionsDemo() {
    // A local log of created actions (local state, only this demo cares)
    const [log, setLog] = useState<AppAction[]>([]);

    // In Topic 6 this becomes store.dispatch(action). For now we only record it.
    const record = (action: AppAction) => setLog((prev) => [action, ...prev]);

    const buttonRow = { display: 'flex', gap: 8, flexWrap: 'wrap' as const, marginBottom: 8 };

    return (
        <div style={{ fontFamily: 'sans-serif', padding: 16 }}>
            <h3>Cart</h3>
            <div style={buttonRow}>
                <button onClick={() => record(itemAdded('p1'))}>Add Keyboard</button>
                <button onClick={() => record(itemAdded('p2'))}>Add Mouse</button>
                <button onClick={() => record(itemQuantityDecreased('p2'))}>Decrease Mouse</button>
                <button onClick={() => record(cartCleared())}>Clear Cart</button>
            </div>

            <h3>Products</h3>
            <div style={buttonRow}>
                <button onClick={() => record(priceChanged('p2', 20))}>Mouse on Sale ($20)</button>
                {/* The async trio: in a real app, these are dispatched over time
            by a thunk or epic as the API request progresses */}
                <button onClick={() => record(fetchStarted())}>Fetch Started</button>
                <button onClick={() => record(fetchSucceeded(sampleProducts))}>Fetch Succeeded</button>
                <button onClick={() => record(fetchFailed('Network error'))}>Fetch Failed</button>
            </div>

            <h3>Auth</h3>
            <div style={buttonRow}>
                <button onClick={() => record(loggedIn({ id: 'u1', displayName: 'Joseph' }))}>
                    Log In
                </button>
                <button onClick={() => record(loggedOut())}>Log Out</button>
            </div>

            <h3>
                Action Log ({log.length}){' '}
                <button onClick={() => setLog([])} disabled={log.length === 0}>Clear Log</button>
            </h3>

            {/* Newest first. Each entry shows the readable description and the
          raw object, so associates can see that an action is just data. */}
            {log.map((action, index) => (
                <div
                    key={log.length - index}
                    style={{ border: '1px solid #ccc', borderRadius: 6, padding: 8, marginBottom: 8 }}
                >
                    <strong>{describeAction(action)}</strong>
                    <pre style={{ background: '#f4f4f4', padding: 8, margin: '8px 0 0' }}>
                        {JSON.stringify(action, null, 2)}
                    </pre>
                </div>
            ))}
        </div>
    );
}