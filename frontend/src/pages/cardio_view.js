import React from "react";
import styles from "../styles/cardio.module.css";
import { Link } from "react-router-dom";

const CardioCourse = () => {
  return (
    <div className={styles.cardioContainer}>
      <section className={styles.classDetails}>
        <h2>Cardio-Kurs Details</h2>
        <img
          src="/images/Cardio Class.jpg"
          alt="Cardio-Kurs"
          className={styles.courseImage}
        />
        <p>
          Unsere Cardio-Kurse bei FitnessGO sind darauf ausgelegt, Ihren Herzschlag in Schwung zu bringen
          und Ihre allgemeine Herz-Kreislauf-Gesundheit zu verbessern. Genießen Sie eine Vielzahl von
          energiegeladenen Workouts, die für alle Fitnessniveaus geeignet sind.
        </p>

        <h3>Kursplan</h3>
        <ul className={styles.scheduleList}>
          <li>Montag: 8:00 Uhr - 9:00 Uhr</li>
          <li>Mittwoch: 18:00 Uhr - 19:00 Uhr</li>
        </ul>

        <h3>Instruktoren</h3>
        <p>
          <strong>
           <Link to="/trainer/687145635fb352c5c02a55d4" className={styles.trainerLink}>
  James Brown
</Link>

          </strong>
          : James hat 10 Jahre Erfahrung in hochintensiven Cardio-Workouts und ist auf Aerobic sowie
          tanzbasiertes Cardio spezialisiert.
        </p>

        <h3>Anforderungen</h3>
        <p>
          Tragen Sie bequeme Trainingskleidung und qualitativ hochwertige Laufschuhe. Bringen Sie eine
          Wasserflasche mit, um hydratisiert zu bleiben.
        </p>

        <Link to="/signup">
          <button className={styles.signupBtn}>Für Cardio Anmelden</button>
        </Link>
      </section>
    </div>
  );
};

export default CardioCourse;
