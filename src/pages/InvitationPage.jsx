import Hero from "../components/Hero/Hero";
import PersonalMessage from "../components/PersonalMessage/PersonalMessage";
import WeddingDetails from "../components/WeddingDetails/WeddingDetails";
import styles from "./InvitationPage.module.css";
import RSVP from "../components/Rsvp/RSVP";
import Footer from "../components/Footer/Footer";

function InvitationPage() {
  return (
    <>
      <div className={styles.heroSequence}>
        <Hero />
        <PersonalMessage />
      </div>

      <WeddingDetails />
      <RSVP />
      <Footer />
    </>
  );
}

export default InvitationPage;
