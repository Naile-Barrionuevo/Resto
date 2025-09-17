import React from 'react';
import styles from './Menu.module.css';

const dishes = [
  { id: 1, name: 'Classic Burger', price: 18.99, image: require('../../assets/burger.jpg'), },
  { id: 2, name: 'Truffle Pasta', price: 24.50, image: require('../../assets/pasta.jpg'), },
  { id: 3, name: 'Salmon Deluxe', price: 27.00, image: require('../../assets/salmon.jpg'), },
  { id: 4, name: 'Gourmet Salad', price: 15.00, image: require('../../assets/salad.jpg'), },
];

function Menu({ onAddToCart }) {
  return (
    <section className={styles.menuSection}>
      <h2 className={styles.title}>CULINARY DELIGHTS</h2>
      <div className={styles.grid}>
        {dishes.map(dish => (
          <div className={styles.card} key={dish.id}>
            <img src={dish.image} alt={dish.name} className={styles.image} />
            <div className={styles.info}>
              <h3>{dish.name}</h3>
              <p className={styles.price}>${dish.price.toFixed(2)}</p>
              <button className={styles.button} onClick={() => onAddToCart && onAddToCart(dish)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;
