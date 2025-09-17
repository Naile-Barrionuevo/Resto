import React from 'react';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.infoSection}>
        <div>
          <h4>Contacto</h4>
          <p>Av. Gourmet 123, Ciudad</p>
          <p>Tel: (123) 456-7890</p>
          <p>Email: info@restogourmet.com</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/menu">Menu</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Síguenos</h4>
          <div className={styles.socialIcons}>
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>
      <div className={styles.copy}>
        &copy; {new Date().getFullYear()} Resto Gourmet. Todos los derechos reservados.
      </div>
    </footer>
  );
}

export default Footer;
