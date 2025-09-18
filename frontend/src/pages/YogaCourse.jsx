import React from "react";
import styles from "../styles/yoga.module.css";
import { Link } from "react-router-dom";

const YogaCourse = () => {
  return (
    <div className={styles.container}>
      <section className={styles.classDetails}>
        <h2>Yoga-Kurs Details</h2>
        <img
          src="/images/Yoga.jpg"
          alt="Yoga-Kurs"
          className={styles.courseImage}
        />
        <p>
          Unsere Yoga-Kurse bei FitnessGO bieten eine ruhige Umgebung, um Ihr körperliches und geistiges Wohlbefinden zu verbessern.
          Begleiten Sie unsere erfahrenen Instruktoren in Sitzungen, die für alle Niveaus geeignet sind, von Anfängern bis zu Fortgeschrittenen.
        </p>

        <h3>Kursplan</h3>
        <ul>
          <li>Montag: 8:00 Uhr - 9:00 Uhr</li>
          <li>Mittwoch: 18:00 Uhr - 19:00 Uhr</li>
          <li>Freitag: 9:00 Uhr - 10:00 Uhr</li>
        </ul>

        <h3>Instruktoren</h3>
        <p>
          <strong>
           <Link to="/trainer/687145335fb352c5c02a55d2" className={styles.trainerLink}>
  Jane Markus
</Link>
          </strong>
          : Zertifizierte Yoga-Instruktorin mit 10 Jahren Erfahrung in Vinyasa und Hatha Yoga.
        </p>

        <h3>Anforderungen</h3>
        <p>
          Bitte bringen Sie Ihre eigene Yogamatte mit und tragen Sie bequeme Kleidung.
          Wasser und Handtücher sind im Fitnessstudio erhältlich.
        </p>

        <Link to="/signup">
          <button className={styles.signupBtn}>Für Yoga Anmelden</button>
        </Link>
      </section>
    </div>
  );
};

export default YogaCourse;
