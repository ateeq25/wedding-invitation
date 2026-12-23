
import wedding from '../../data/wedding';
import couple7 from "../../assets/images/couple7.jpg";
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer
      className={styles.footer}
      style={{ '--footer-background': `url(${couple7})` }}
    >
      <div className={styles.container}>
        <p className={styles.blessingArabic} lang="ar" dir="rtl">
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </p>

        <p className={styles.blessingTranslation}>
          May Allah bless you both, shower His blessings upon you,
          and bring you together in goodness.
        </p>

        <div className={styles.divider}>
          <span />
          <span className={styles.ornament}>✦</span>
          <span />
        </div>

        <h2 className={styles.names}>
          {wedding.couple.displayName}
        </h2>


        <p className={styles.closing}>
          Thank you for being part of our beginning.
        </p>
      </div>

      <div className={styles.bottom}>
        <p>
          Designed by{' '}
          <a
            href="https://www.instagram.com/infinie_studio/"
            target="_blank"
            rel="noreferrer"
          >
            inFinie Studio
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
