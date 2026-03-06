import styles from '../App.module.css';
import Slider from '../components/Slider/slider';
import React from 'react';

const Home = () => {
  return (
    <main className={styles.heroSection}>
      <div className={styles.leftColumn}>
        <h1>SAHAR Coffee</h1>
        <p>SAHAR is a cozy specialty coffee place...</p>
        <h2>Opening Hours</h2>
        <p>Mon-Fri: 08:00 - 20:00</p>
        <p>Sat-Sun: 09:00 - 18:00</p>
        <h2>Location</h2>
        <div className={styles.mapContainer}>
          <iframe
  title="SAHAR Location"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.9744837563637!2d26.069151276646844!3d44.43365990159424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff43f3366967%3A0xc3b44b24f5a3e1e4!2sSahar!5e0!3m2!1sro!2sro!4v1700000000000"
  width="100%"
  height="200"
  style={{ border: 0, borderRadius: "8px" }}
  allowFullScreen=""
  loading="lazy"
></iframe>
        </div>
      </div>
      <div className={styles.rightColumn}>
          <Slider images={[]} />
      </div>
    </main>
  );
};

export default Home;