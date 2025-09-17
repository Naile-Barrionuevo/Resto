import React from 'react';
import styles from './Contact.module.css';

function Contact() {
  return (
    <main className={styles.contact}>
      <section className={styles.section}>
        <h2 className={styles.title}>Contact</h2>
        <p className={styles.text}>¿Tienes preguntas o quieres reservar? Contáctanos y te responderemos a la brevedad.</p>
        <form className={styles.form}>
          <input type="text" placeholder="Nombre" className={styles.input} required />
          <input type="email" placeholder="Email" className={styles.input} required />
          <textarea placeholder="Mensaje" className={styles.textarea} required />
          <button type="submit" className={styles.button}>Enviar</button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
