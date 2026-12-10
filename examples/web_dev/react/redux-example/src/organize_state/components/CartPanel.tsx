
/*
    The visual cart. Everything shown here is DERIVED data from
    selectors: line items (cart IDs joined with product details),
    the item count, and the total.
*/
import type { CartLineItem } from '../features/cart/cartSelectors';

interface CartPanelProps {
    lineItems: CartLineItem[];
    itemCount: number;
    total: number;
    onAdd: (productId: string) => void;
    onRemove: (productId: string) => void;
    onClear: () => void;
}

export function CartPanel({
    lineItems,
    itemCount,
    total,
    onAdd,
    onRemove,
    onClear,
}: CartPanelProps) {
    return (
        <section style={{ flex: 1, border: '2px solid #333', borderRadius: 6, padding: 12 }}>
            <h2>Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})</h2>

            {lineItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr>
                            <th align="left">Product</th>
                            <th>Qty</th>
                            <th align="right">Price</th>
                            <th align="right">Line Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lineItems.map(({ product, quantity, lineTotal }) => (
                            <tr key={product.id}>
                                <td>{product.name}</td>
                                <td align="center">
                                    <button onClick={() => onRemove(product.id)}>−</button>
                                    {' '}{quantity}{' '}
                                    <button onClick={() => onAdd(product.id)}>+</button>
                                </td>
                                {/* The price comes from the products table, not the cart,
                    so a price change shows up here automatically */}
                                <td align="right">${product.price.toFixed(2)}</td>
                                <td align="right">${lineTotal.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <h3 style={{ textAlign: 'right' }}>Total: ${total.toFixed(2)}</h3>

            <button onClick={onClear} disabled={lineItems.length === 0}>
                Clear cart
            </button>
        </section>
    );
}