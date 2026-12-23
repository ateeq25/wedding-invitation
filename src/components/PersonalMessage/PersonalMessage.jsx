import styles from "./PersonalMessage.module.css";
import wedding from "../../data/wedding";
import { motion } from "motion/react";

const signature = `With love, ${wedding.couple.firstName} & ${wedding.couple.secondName}.`;
const letterVariants = {
  hidden: {
    opacity: 0,
    y: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.25,
      ease: "easeOut",
    },
  },
};

function PersonalMessage() {
  return (
    <section className={styles.message} id="message">
      <div className={styles.content}>
        <p className={styles.eyebrow}>A note from us</p>

        <h2 className={styles.heading}>
          A blessed beginning, shared with you.
        </h2>

        <p className={styles.body}>
          With the blessings and mercy of Allah, we begin a new chapter of our
          lives together. We are grateful for the love and support of our
          families and friends, and it would mean so much to have you join us as
          we celebrate our Nikah and make du'a for a marriage filled with love,
          peace and barakah.
        </p>

        <motion.span
          className={styles.signature}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.8 }}
          transition={{
            delayChildren: 0.2,
            staggerChildren: 0.06,
          }}
          aria-label={signature}
        >
          {Array.from(signature).map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              variants={letterVariants}
              aria-hidden="true"
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.span>
      </div>
    </section>
  );
}

export default PersonalMessage;
