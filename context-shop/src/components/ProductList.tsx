import {products} from '../data/product';
import {ProductCard} from './ProductCard';

export function ProductList() {
    return (
        <section>
            <h2>Список товаров</h2>
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </section>
    )
}