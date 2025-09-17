import React from 'react';
import SliderPromos from '../components/SliderPromos/SliderPromos';
import DecorativeSeparator from '../components/DecorativeSeparator';
import Hero from '../components/Hero/Hero';
import styles from './Home.module.css';
import chef from '../assets/chef.jpg';
import Testimonials from '../components/Testimonials/Testimonials';


function Home() {
  return (
    <main className={styles.home}>
  <SliderPromos />
  <DecorativeSeparator />
  <Hero />
      <section className={styles.storySection}>
        <div className={styles.storyContent}>
          <div className={styles.textBox}>
            <h2 className={styles.title}>Our Story</h2>
            <p>
              Resto Gourmet nació de la pasión por la alta cocina y el deseo de crear experiencias inolvidables. Nuestro chef fusiona tradición y creatividad en cada plato, en un ambiente elegante y acogedor.
            </p>
          </div>
          <img src={chef} alt="Chef" className={styles.storyImage} />
        </div>
      </section>
      <Testimonials />
    </main>
  );
}

export default Home;
