/*
    A connected component for the cart. Whether the cart is 
    collapsed only matters to THIS component, so it stays 
    in local useState.
*/
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
    selectCartItems,
    selectCartItemCount,
    type CartLineItem,
} from '../features/cart/cartSelectors';
import { selectProductEntities } from '../features/products/productSelectors';
import { itemAdded, itemQuantityDecreased, cartCleared } from '../features/cart/cartSlice';
import { CartPanel } from './CartPanel';

export function Cart() {
    // Select raw values from the store (existing references)
    const cartItems = useAppSelector(selectCartItems);
    const productEntities = useAppSelector(selectProductEntities);
    const itemCount = useAppSelector(selectCartItemCount); // Returns a number (a primitive)
    const dispatch = useAppDispatch();

    // LOCAL state: only this component cares whether the panel is open
    const [isOpen, setIsOpen] = useState(true);

    // Derived data is calculated during render from the selected values.
    // Don't do this calculation INSIDE useSelector: it builds a new array
    //  every time, which would re-render this component after every dispatch.
    //    ('memoizedSelectors.ts' (src/redux_react/bonus/memoizedSelectors.ts) 
    //      explains why and shows the fix.)
    const lineItems: CartLineItem[] = cartItems.flatMap((item) => {
        const product = productEntities[item.productId];
        if (!product) return [];
        return [{ product, quantity: item.quantity, lineTotal: product.price * item.quantity }];
    });
    const total = lineItems.reduce((sum, line) => sum + line.lineTotal, 0);

    return (
        <aside style={{ flex: 1 }}>
            <button onClick={() => setIsOpen((open) => !open)} style={{ marginBottom: 8 }}>
                {isOpen ? 'Hide cart' : `Show cart (${itemCount})`}
            </button>

            {isOpen && (
                <CartPanel
                    lineItems={lineItems}
                    itemCount={itemCount}
                    total={total}
                    onAdd={(id) => dispatch(itemAdded(id))}
                    onRemove={(id) => dispatch(itemQuantityDecreased(id))}
                    onClear={() => dispatch(cartCleared())}
                />
            )}
        </aside>
    );
}