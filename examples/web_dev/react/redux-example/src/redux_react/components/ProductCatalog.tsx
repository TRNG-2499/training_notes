/*
    A "connected" component. It reads from the store and dispatches
    actions itself, then hands plain props to the reusable ProductList
    from (which still knows nothing about Redux).
*/
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
    selectProductIds,
    selectProductEntities,
    selectProductsStatus,
    selectProductsError,
} from '../features/products/productSelectors';
import { fetchProducts, priceChanged } from '../features/products/productSlice';
import { itemAdded } from '../features/cart/cartSlice';
import { ProductList } from './ProductList';

export function ProductCatalog() {
    const productIds = useAppSelector(selectProductIds);
    const productEntities = useAppSelector(selectProductEntities);
    const status = useAppSelector(selectProductsStatus);
    const error = useAppSelector(selectProductsError);
    const mouse = productEntities['p2'];

    const dispatch = useAppDispatch();

    const products = productIds.map((id) => productEntities[id]);

    return (
        <section style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                {/* useAppDispatch understands thunks, so this is fully typed */}
                <button onClick={() => dispatch(fetchProducts(false))} disabled={status === 'loading'}>
                    Load Products
                </button>
                <button onClick={() => dispatch(fetchProducts(true))} disabled={status === 'loading'}>
                    Load (simulate failure)
                </button>
                <span>Status: <code>{status}</code></span>
            </div>

            {status === 'idle' && <p>Click "Load Products" to fetch the catalog.</p>}
            {status === 'loading' && <p>Loading products…</p>}
            {status === 'failed' && <p style={{ color: 'crimson' }}>Error: {error}</p>}

            {status === 'succeeded' && (
                <>
                    <ProductList products={products} onAdd={(id) => dispatch(itemAdded(id))} />

                    {mouse && (
                        <button
                            onClick={() =>
                                dispatch(priceChanged({ productId: 'p2', newPrice: mouse.price === 25 ? 20 : 25 }))
                            }
                        >
                            {mouse.price === 25 ? 'Put Wireless Mouse on sale ($20)' : 'End Wireless Mouse sale ($25)'}
                        </button>
                    )}
                </>
            )}
        </section>
    );
}