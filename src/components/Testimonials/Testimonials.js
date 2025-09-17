import React from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
  { name: 'Ana G.', comment: '¡Una experiencia gourmet inolvidable! El ambiente y los platos son excepcionales.', stars: 5 },
  { name: 'Carlos M.', comment: 'El mejor restaurante de la ciudad. Atención y calidad de primera.', stars: 5 },
  { name: 'Lucía P.', comment: 'Sabores únicos y presentación impecable. ¡Volveré pronto!', stars: 4 },
];

function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <h2 className={styles.title}>Testimonials</h2>
      <div className={styles.cards}>
        {testimonials.map((t, idx) => (
          <div className={styles.card} key={idx}>
            <div className={styles.stars}>{'★'.repeat(t.stars)}{'☆'.repeat(5 - t.stars)}</div>
            <p className={styles.comment}>&ldquo;{t.comment}&rdquo;</p>
            <div className={styles.name}>- {t.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
