import wedding from '../../data/wedding';
import styles from './WeddingDetails.module.css';

import invitationCard from '../../assets/images/invitation-card.jpg';

function WeddingDetails() {
  return (
    <section className={styles.details} id="details">
      <div className={styles.container}>
        <div className={styles.information}>
          <p className={styles.eyebrow}>You are invited to</p>

          <h2 className={styles.heading}>
            The Nikkah of
            <span> {wedding.couple.firstName} & {wedding.couple.secondName}. </span>
          </h2>

          <p className={styles.intro}>
            With gratitude to Allah, our families joyfully invite you to witness and celebrate the beginning of our marriage.
          </p>

          <div className={styles.detailGroup}>
            <h3>Date & Time</h3>
            <p>{wedding.date.full}</p>
            <p>{wedding.date.time}</p>
          </div>

          <div className={styles.detailGroup}>
            <h3>Venue</h3>
            <p>{wedding.venue.name}</p>
            <p>{wedding.venue.address}</p>

            {wedding.venue.mapLink && (
              <a
                href={wedding.venue.mapLink}
                target="_blank"
                rel="noreferrer"
                className={styles.mapLink}
              >
                View location
              </a>
            )}
          </div>
        </div>

        <div className={styles.cardContainer}>
          <img
            src={invitationCard}
            alt="Wedding invitation card for Amina and Tunde"
            className={styles.invitationCard}
          />

          <a
            href={invitationCard}
            download="Amina-and-Tunde-Wedding-Invitation.jpg"
            className={styles.downloadButton}
          >
            Download invitation card
          </a>
        </div>
      </div>
    </section>
  );
}

export default WeddingDetails;