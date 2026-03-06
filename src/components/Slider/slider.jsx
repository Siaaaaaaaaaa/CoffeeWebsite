import React, { useState, useEffect } from "react";
import styles from '../../App.module.css'; // CSS Modules

function Slider({ images = [] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (images.length === 0) return; // nu face nimic dacă nu sunt imagini

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  if (images.length === 0) {
    // placeholder dacă nu sunt imagini
    return <div className={styles.placeholder}>Slider placeholder</div>;
  }

  return (
    <div className={styles.slider}>
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Slide ${index}`}
          className={index === current ? styles.active : ""}
        />
      ))}
    </div>
  );
}

export default Slider;
