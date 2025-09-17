import React from 'react';
import styles from './About.module.css';

function About() {
  return (
    <main className={styles.about}>
      <section className={styles.section}>
        <h2 className={styles.title}>About Us</h2>
        <p className={styles.text}>
          En Resto Gourmet, la excelencia culinaria y el servicio personalizado son nuestra pasión. Nuestro equipo combina ingredientes frescos y técnicas innovadoras para ofrecer una experiencia única en cada visita.
        </p>
      </section>
    </main>
  );
}

export default About;
