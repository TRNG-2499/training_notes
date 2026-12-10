import type { Product, ProductsState } from './productTypes';

export function normalizeProducts(
    products: Product[]
): Pick<ProductsState, 'ids' | 'entities'> {
    const ids: string[] = [];
    const entities: Record<string, Product> = {};

    for (const product of products) {
        ids.push(product.id);
        entities[product.id] = product;
    }

    return { ids, entities };
}