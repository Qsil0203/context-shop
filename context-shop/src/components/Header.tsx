import {useCart} from '../context/CardContext.tsx'

export function Header() {
    const {cart} = useCart()
    return (
        <header>
            <h1>TechStore</h1>
            <p>Товаров в корзине: {cart.length}</p>
        </header>
    )
}