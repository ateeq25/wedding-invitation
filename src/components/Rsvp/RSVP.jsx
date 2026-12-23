import { useRef, useState } from "react";
import { submitRSVP } from "../../services/rsvp";
import styles from "./RSVP.module.css";
import couple6 from "../../assets/images/couple6.jpg";

function RSVP() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");

  // Prevent multiple submissions while a request is in progress.
  const submissionLock = useRef(false);

  // Keep the same ID when retrying an uncertain submission.
  const [submissionId] = useState(() => crypto.randomUUID());

  const isAttending = attendance === "Yes";

  const handleAttendanceChange = (value) => {
    setAttendance(value);
    setGuests(value === "Yes" ? "1" : "0");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submissionLock.current) return;

    if (!name.trim() || !attendance) return;

    if (isAttending && (!guests || Number(guests) < 1)) return;

    submissionLock.current = true;
    setStatus("submitting");

    try {
      const result = await submitRSVP({
        name: name.trim(),
        attendance,
        guests: Number(guests),
        message: message.trim(),
        submissionId,
      });

      if (!result.success) {
        throw new Error(result.message || "Unable to submit RSVP.");
      }

      setStatus("submitted");
    } catch (error) {
      console.error("RSVP submission failed:", error);

      submissionLock.current = false;
      setStatus("error");
    }
  };

  if (status === "submitted") {
    return (
      <section
        className={styles.rsvp}
        id="rsvp"
        style={{ "--rsvp-background": `url(${couple6})` }}
      >
        <div className={styles.container}>
          <p className={styles.eyebrow}>Thank you</p>

          <h2 className={styles.heading}>Your response has been sent.</h2>

          <p className={styles.description}>
            Thank you for taking the time to respond. We look forward to
            celebrating this special day with you.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className={styles.rsvp}
      id="rsvp"
      style={{ "--rsvp-background": `url(${couple6})` }}
    >
      <div className={styles.container}>
        <p className={styles.eyebrow}>Kindly respond</p>

        <h2 className={styles.heading}>Will you join us?</h2>

        <p className={styles.description}>
          Your presence would mean so much to us. Please let us know if you'll
          be joining our celebration.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          {/* Guest name */}
          <div className={styles.field}>
            <label htmlFor="guest-name">Your name</label>

            <input
              id="guest-name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              required
            />
          </div>

          {/* Attendance selection */}
          <fieldset className={styles.field}>
            <legend>Will you be attending?</legend>

            <div className={styles.attendanceOptions}>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="attendance"
                  value="Yes"
                  checked={attendance === "Yes"}
                  onChange={() => handleAttendanceChange("Yes")}
                  required
                />

                <span>Joyfully accepts</span>
              </label>

              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="attendance"
                  value="No"
                  checked={attendance === "No"}
                  onChange={() => handleAttendanceChange("No")}
                />

                <span>Regretfully declines</span>
              </label>
            </div>
          </fieldset>

          {/* Number of guests */}
          <div className={styles.field}>
            <label htmlFor="guest-count">Number of guests</label>

            <input
              id="guest-count"
              type="number"
              min="1"
              step="1"
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
              disabled={!isAttending}
              required={isAttending}
            />

            <span className={styles.hint}>Including yourself.</span>
          </div>

          {/* Optional message */}
          <div className={styles.field}>
            <label htmlFor="guest-message">A message for us (optional)</label>

            <textarea
              id="guest-message"
              rows="4"
              placeholder="Leave us a little note..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </div>

          {/* Error message */}
          {status === "error" && (
            <p className={styles.error} role="alert">
              Something went wrong while sending your response. Please try
              again.
            </p>
          )}

          {/* Submit button */}
          <button
            type="submit"
            className={styles.submitButton}
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send Reply"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default RSVP;
