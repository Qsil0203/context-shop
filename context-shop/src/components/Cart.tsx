import { useCart } from '../context/CardContext.tsx';

export function Cart() {
  const { cart, removeFromCart, clearCart, addToCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <section>
      <h2>Корзина</h2>
      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.product.id}>
                <span>{item.product.name}</span>
                <span> — {item.quantity} шт.</span>
                <span> (Цена: {item.product.price * item.quantity})</span>
                <button onClick={() => removeFromCart(item.product.id)}>
                  Убрать 1
                </button>
                <button onClick={() => addToCart(item.product)}>
                  Добавить 1
                </button>
              </li>
            ))}
          </ul>
          <p>Итого: {total}</p>
          <button onClick={clearCart}>Очистить корзину</button>
        </>
      )}
    </section>
  );
}
