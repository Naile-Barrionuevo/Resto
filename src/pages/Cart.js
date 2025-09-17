import React from 'react';
import CartComponent from '../components/Cart/Cart';
import styles from './Cart.module.css';

function Cart() {
  // Simulación de carrito vacío para la página de checkout
  return (
    <main className={styles.cartPage}>
      <CartComponent items={[]} onCheckout={() => {}} />
    </main>
  );
}

export default Cart;
