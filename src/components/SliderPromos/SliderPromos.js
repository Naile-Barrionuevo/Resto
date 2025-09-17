import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './SliderPromos.module.css';

const promos = [
  {
    image: require('../../assets/pasta.jpg'),
    text: 'TASTE OUR NEW PASTA!',
    cta: 'View Along',
  },
  {
    image: require('../../assets/hero2.jpg'),
    text: '20% OFF YOUR FIRST ORDER',
    cta: 'ARUARUN FOODS',
  },
  {
    image: require('../../assets/hero3.jpg'),
    text: '',
    cta: null,
  },
  {
    image: require('../../assets/salmon.jpg'),
    text: '',
    cta: null,
  },
  {
    image: require('../../assets/burger.jpg'),
    text: '',
    cta: null,
  },
];


function SliderPromos() {
  return (
    <section className={styles.sliderPromos}>
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
  // navigation eliminado para que solo se vean los dots
        loop
        spaceBetween={24}
        slidesPerView={3}
        breakpoints={{
          0: { slidesPerView: 1, spaceBetween: 12 },
          600: { slidesPerView: 2, spaceBetween: 16 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        }}
        className={styles.swiper}
      >
        {promos.map((promo, idx) => (
          <SwiperSlide key={idx}>
            <div className={styles.card}>
              <img src={promo.image} alt={promo.text} className={styles.image} />
              {(promo.text || promo.cta) && (
                <div className={styles.cardOverlay}>
                  {promo.text && <div className={styles.cardText}>{promo.text}</div>}
                  {promo.cta && <button className={styles.cardCta}>{promo.cta}</button>}
                </div>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default SliderPromos;
