/*
    Displays the product catalog with an "Add to cart" button per product.
    This component doesn't own any state; it receives data and a
    callback from its parent.
*/
import type { Product } from '../features/products/productTypes';

interface ProductListProps {
    products: Product[];
    onAdd: (productId: string) => void;
}

export function ProductList({ products, onAdd }: ProductListProps) {
    return (
        <section style={{ flex: 1 }}>
            <h2>Products</h2>

            {products.map((product) => (
                <div
                    key={product.id}
                    style={{ border: '1px solid #ccc', borderRadius: 6, padding: 12, marginBottom: 8 }}
                >
                    <strong>{product.name}</strong>
                    <div>${product.price.toFixed(2)}</div>

                    {/* Only the ID is sent up. The cart doesn't need a copy of the product. */}
                    <button onClick={() => onAdd(product.id)}>Add to cart</button>
                </div>
            ))}
        </section>
    );
}