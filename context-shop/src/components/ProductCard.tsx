import type {Product} from '../types/Product';
import {useCart} from '../context/CardContext';

interface ProductCartProps {
    product: Product;
}

export function ProductCard({ product }: ProductCartProps) {
    const { addToCart } = useCart();
    return (
        <article>
            <h3>{product.name}</h3>
            <p>Цена: {product.price}</p>
            <button onClick={() => addToCart(product)}>Добавить в корзину</button>
        </article>
    )
}