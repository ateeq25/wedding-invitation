import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

import coupleImage from "../../assets/images/couple.jpg";
import coupleImage2 from "../../assets/images/couple2.jpg";
import coupleImage3 from "../../assets/images/couple3.jpg";
import coupleImage4 from "../../assets/images/couple4.jpg";
import coupleImage5 from "../../assets/images/couple5.jpg";
import wedding from "../../data/wedding";
import styles from "./Hero.module.css";

const slides = [
  coupleImage,
  coupleImage2,
  coupleImage3,
  coupleImage4,
  coupleImage5,
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero} id="home">
      <div className={styles.background}>
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide}
            src={slides[currentSlide]}
            alt={`${wedding.couple.displayName} wedding portrait`}
            className={styles.heroImage}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.8, ease: "easeInOut" },
              scale: { duration: 6, ease: "easeInOut" },
            }}
          />
        </AnimatePresence>
      </div>

      <div className={styles.overlay} />

      <div className={styles.heroContent}>
        <p className={styles.eyebrow}>You are invited to celebrate the wedding of</p>

        <h1 className={styles.names}>{wedding.couple.displayName}</h1>

        <p className={styles.date}>{wedding.date.full}</p>
      </div>

      <a href="#message" className={styles.scrollPrompt}>
        <span>Scroll to see more</span>
        <ChevronDown size={18} strokeWidth={1.3} />
      </a>
    </section>
  );
}

export default Hero;
