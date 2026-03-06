import React from 'react';
import styles from '../../App.module.css'; // Importing the shared styles
import mailImage from "../../poze/mail.png"
import git from "../../poze/git.png"
import linkedin from "../../poze/linkedin.png"

const Footer = () => (
  <footer className={styles.footer}>
    <div>
      <h2>Contact</h2>
      <p>©FSA - Applied Mathematics and Computer Science, 2025–2026</p>
      <p>Author: Mares Anastasia Maria, 1341</p>
    </div>
    <ul className={styles.socialLinks}>
      <li><a href="mailto:anastasiamaria.mares@gmail.com"><img src=
      {mailImage} alt="Email" /></a></li>
      <li><a href="https://www.linkedin.com/in/anastasiamares/"><img src={linkedin} alt="LinkedIn" /></a></li>
      <li><a href="https://github.com/Siaaaaaaaaaa"><img src={git} alt="GitHub" /></a></li>
    </ul>
  </footer>
);

export default Footer;