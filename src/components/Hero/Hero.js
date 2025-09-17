import React from 'react';
import styles from './Hero.module.css';
import hero1 from '../../assets/hero1.jpg';
import { Link } from 'react-router-dom';



function Hero() {
  return (
    <section className={styles.hero}>
      <img src={hero1} alt="The Gourmet Table" className={styles.image} />
      <div className={styles.overlay}>
        <div className={styles.circle}>
          <div className={styles.logoText}>THE GOURMET TABLE</div>
          <Link to="/menu" className={styles.button}>EXPLORE MENU</Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
