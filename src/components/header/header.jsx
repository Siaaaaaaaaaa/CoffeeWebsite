import React, { useState } from 'react';
import styles from '../../App.module.css';
import logo from "../../poze/logo_site.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={`${styles.topBar} ${menuOpen ? styles.menuOpen : styles.menuClosed}`}
      style={{ backgroundColor: "inherit" }} // fundal moștenit de la pageWrapper
    >
      {/* Logo cu toggle meniu */}
      <div className={styles.logo} onClick={() => setMenuOpen(!menuOpen)}>
        <img src={logo} alt="SAHAR logo" />
      </div>

      {/* Meniu slide */}
      <nav className={`${styles.navbar} ${menuOpen ? styles.navVisible : styles.navHidden}`}>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/about">About Sahar</a></li>
          <li><a href="/reviews">Leave us a Review</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
