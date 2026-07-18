import React from "react";
import styles from "./styler.module.css";
import Link from "next/link";

const Button = () => {
  return (
    <div className={`${styles.cardButton} brightness-200 `}>
      <ul>
        <li className={styles.isoPro}>
          <span></span>
          <span></span>
          <span></span>
          <section>
            <svg
              viewBox="0 0 320 512"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.svg}
            >
              <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"></path>
            </svg>
          </section>
          <div className={styles.text}><Link
                href="https://www.facebook.com/share/19jwzHoXgW/?mibextid=wwXIfr"
                target="_blank">
                    Facebook </Link> </div>
        </li>
        <li className={styles.isoPro}>
          <span></span>
          <span></span>
          <span></span>
        </li>
        <li className={styles.isoPro}>
          <span></span>
          <span></span>
          <span></span>
          <section>
            <svg
              className={styles.svg}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path d="M100.28 448H7.4V148.9h92.88zm-46.44-338C24.64 110 0 85.3 0 55.6 0 25.4 24.64 0 53.84 0s53.84 25.4 53.84 55.6c0 29.7-24.64 54.4-53.84 54.4zM447.9 448h-92.68V302.4c0-34.7-12.4-58.4-43.4-58.4-23.7 0-37.8 15.9-44 31.3-2.3 5.6-2.9 13.4-2.9 21.2V448h-92.68s1.2-273.7 0-302.1h92.68v42.8c12.3-19 34.3-46.1 83.4-46.1 60.9 0 106.6 39.8 106.6 125.3V448z" />
            </svg>
          </section>
          <div className={styles.text}><Link
                href="https://www.linkedin.com/in/muhammad-mustafa-a06965286"
                target="_blank">
                     LinkedIn</Link> </div>
        </li>
        <li className={styles.isoPro}>
          <span></span>
          <span></span>
          <span></span>
          <section>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
              className={styles.svg}
              fill="currentColor"
            >
              <path d="M349.33 69.33H162.67C99.65 69.33 69.33 99.65 69.33 162.67v186.66C69.33 412.35 99.65 442.67 162.67 442.67h186.66c63.02 0 93.34-30.32 93.34-93.34V162.67c0-63.02-30.32-93.34-93.34-93.34zM256 346.67c-50.69 0-90.67-39.98-90.67-90.67S205.31 165.33 256 165.33 346.67 205.31 346.67 256 306.69 346.67 256 346.67zm104.89-186.09a21.33 21.33 0 11-21.33-21.33 21.33 21.33 0 0121.33 21.33zM403.2 403.2c-6.4 19.2-19.2 32-38.4 38.4-26.56 8.32-89.6 6.4-119.04 6.4s-92.48 1.92-119.04-6.4c-19.2-6.4-32-19.2-38.4-38.4-8.32-26.56-6.4-89.6-6.4-119.04s-1.92-92.48 6.4-119.04c6.4-19.2 19.2-32 38.4-38.4 26.56-8.32 89.6-6.4 119.04-6.4s92.48-1.92 119.04 6.4c19.2 6.4 32 19.2 38.4 38.4 8.32 26.56 6.4 89.6 6.4 119.04s1.92 92.48-6.4 119.04z" />
            </svg>
          </section>
          <div className={styles.text}><Link
                href="https://www.instagram.com/mmustafamh?igsh=dzRoMzhma2JudGpl&utm_source=qr"
                target="_blank">
                     Instagram</Link> </div>
        </li>
      </ul>
    </div>
  );
};

export default Button;
