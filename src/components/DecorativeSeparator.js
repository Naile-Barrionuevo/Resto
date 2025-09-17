

import React from 'react';
import styles from './DecorativeSeparator.module.css';
import hojaImg from '../assets/hoja.png';

const DecorativeSeparator = () => (
  <div className={styles.separatorContainer}>
    <img
      src={hojaImg}
      alt="Decoración hoja gourmet"
      className={styles.leafImg}
      width={48}
      height={64}
      loading="lazy"
      aria-hidden="true"
    />
    <div className={styles.line} />
  </div>
);

export default DecorativeSeparator;
