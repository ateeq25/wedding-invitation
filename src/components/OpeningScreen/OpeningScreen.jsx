import { useState } from "react";
import { motion } from "motion/react";

import styles from "./OpeningScreen.module.css";
import curtainImage from "../../assets/images/curtainImage.jpg";

const heading = "You are invited";

const letterVariants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.25,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

function OpeningScreen({ onComplete }) {
  const [isOpening, setIsOpening] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;

    setIsOpening(true);

    window.setTimeout(() => {
      onComplete();
    }, 1550);
  };

  return (
    <main
      className={`${styles.openingScreen} ${isOpening ? styles.isOpening : ""}`}
    >
      <div className={styles.content}>
        <motion.p
          className={styles.heading}
          initial="hidden"
          animate={isOpening ? "exit" : "visible"}
          transition={{
            delayChildren: isOpening ? 0 : 1.7,
            staggerChildren: isOpening ? 0 : 0.07,
          }}
          aria-label={heading}
        >
          {Array.from(heading).map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              className={styles.letter}
              variants={letterVariants}
              aria-hidden="true"
              onAnimationComplete={() => {
                if (index === heading.length - 1 && !isOpening) {
                  setShowButton(true);
                }
              }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.p>

        <div className={styles.envelopeWrapper}>
          <div className={styles.envelope}>
            <div className={styles.envelopeLeft}>
              <img src={curtainImage} alt="" />
            </div>

            <div className={styles.envelopeRight}>
              <img src={curtainImage} alt="" />
            </div>
          </div>
        </div>

        <motion.button
          type="button"
          className={styles.openButton}
          onClick={handleOpen}
          disabled={isOpening || !showButton}
          initial={{ opacity: 0 }}
          animate={{
            opacity: showButton && !isOpening ? 1 : 0,
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Click to open invitation
        </motion.button>
      </div>
    </main>
  );
}

export default OpeningScreen;
