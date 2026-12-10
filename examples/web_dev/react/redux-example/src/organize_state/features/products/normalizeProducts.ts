import type { Product, ProductsState } from './productTypes';

/*
    Pick<T, K> is a TypeScript utility type that creates a new type by selecting
    containing only the properties listed in K from an original type T. In this
    case, we are creating a new type that contains only the 'ids' and 'entities'

    This is useful for the normalizeProducts function because it allows us to 
    return only the parts of the ProductsState that are relevant to the normalization
    process, without exposing the entire state structure. It helps keep the function's 
    return type focused and clear.
*/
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