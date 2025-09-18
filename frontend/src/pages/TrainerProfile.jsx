import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import styles from "../styles/trainers.module.css";
import { AuthContext } from "../context/AuthContext";

const TrainerProfile = ({ message }) => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [trainer, setTrainer] = useState(null);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [formMsg, setFormMsg] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainer = async () => {
      try {
        const res = await fetch(`http://localhost:10065/api/trainers/${id}`);
        const data = await res.json();
        setTrainer(data);
      } catch (err) {
        console.error("Fehler beim Abrufen des Trainers:", err);
        setFormMsg("Trainer konnte nicht geladen werden.");
      } finally {
        setLoading(false);
      }
    };

    fetchTrainer();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!bookingDate || !bookingTime) {
      setFormMsg("Bitte wählen Sie Datum und Uhrzeit!");
      return;
    }

    if (!trainer || !trainer._id) {
      setFormMsg("Fehler: Trainer-ID fehlt.");
      return;
    }

    if (!user || (!user.id && !user._id)) {
      setFormMsg("Sie müssen angemeldet sein, um eine Buchung vorzunehmen.");
      return;
    }

    try {
      const response = await fetch("http://localhost:10065/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user: user.id || user._id,
          trainer: trainer._id,
          bookingDate,
          bookingTime,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Fehler bei der Buchung");
      }

      setFormMsg(`Training gebucht für ${bookingDate} um ${bookingTime}!`);
      setBookingDate("");
      setBookingTime("");
    } catch (error) {
      setFormMsg(error.message);
    }
  };

  if (loading) return <p>Lade Trainerdaten...</p>;

  return (
    <div className={styles.profileContainer}>
      {/* Trainer Details */}
      <div className={styles.profileDetails}>
        <h1>{trainer?.name || "Unbekannter Trainer"}</h1>
        <p className={styles.certification}>Certified Personal Trainer</p>
        <p className={styles.bio}>{trainer?.bio}</p>
        <h3>Specialities</h3>
        <p className={styles.specialities}>{trainer?.expertise}</p>
      </div>

      {/* Booking Form */}
      <div className={styles.bookingSection}>
        <h2>Book a Training Session</h2>
        {(message || formMsg) && (
          <p className={styles.message}>{message || formMsg}</p>
        )}
        <form onSubmit={handleSubmit}>
          <label htmlFor="booking_date">Date:</label>
          <input
            type="date"
            id="booking_date"
            value={bookingDate}
            onChange={(e) => setBookingDate(e.target.value)}
            required
          />

          <label htmlFor="booking_time">Time:</label>
          <input
            type="time"
            id="booking_time"
            value={bookingTime}
            onChange={(e) => setBookingTime(e.target.value)}
            required
          />

          <button type="submit" className={styles.bookBtn}>
            Book Now
          </button>
        </form>
      </div>

      {/* Profile Image */}
      <div className={styles.profileImage}>
        <img
          src={
            trainer?.profile_pic
              ? `/images/${trainer.profile_pic}`
              : "/images/default.jpg"
          }
          alt="Trainer"
        />
      </div>
    </div>
  );
};

export default TrainerProfile;
