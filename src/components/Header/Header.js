import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';
import logo from '../../assets/logo.png';
import carroImg from '../../assets/carro.png';
import Cart from '../Cart/Cart';

const navLinks = [
  { to: '/', label: 'HOME' },
  { to: '/menu', label: 'MENU' },
  { to: '/about', label: 'ABOUT US' },
  { to: '/contact', label: 'CONTACT' }
];

function Header() {
  const location = useLocation();
  const [cartOpen, setCartOpen] = useState(false);
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <img src={logo} alt="Logo" className={styles.logo} />
      </div>
      <nav>
        <ul className={styles.navList}>
          {navLinks.map(link => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={
                  location.pathname === link.to ? styles.active : ''
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <button
        className={styles.cartIconBtn}
        aria-label="Ver carrito"
        onClick={() => setCartOpen(true)}
      >
        <img src={carroImg} alt="Carrito de compras" className={styles.cartIcon} />
      </button>
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}

export default Header;
