import React from "react";
import styles from "../styles/WeightLifting.module.css";
import { Link } from "react-router-dom";

const WeightLiftingCourse = () => {
  return (
    <div className={styles.container}>
      <section className={styles.classDetails}>
        <h2>Gewichtheben-Kurs Details</h2>

        <img
          src="/images/Weight Lifting Class.jpg"
          alt="Gewichtheben-Kurs"
          className={styles.courseImage}
        />

        <p>
          Schließen Sie sich unseren Gewichtheben-Kursen bei <strong>FitnessGO</strong> an, um unter der Anleitung unserer
          professionellen Trainer Kraft und Muskeln aufzubauen. Egal, ob Sie Anfänger oder erfahrener
          Gewichtheber sind – wir haben das richtige Programm für Sie.
        </p>

        <h3>Kursplan</h3>
        <ul>
          <li>Dienstag: 7:00 Uhr – 8:00 Uhr</li>
          <li>Donnerstag: 17:00 Uhr – 18:00 Uhr</li>
          <li>Samstag: 10:00 Uhr – 11:00 Uhr</li>
        </ul>

        <h3>Instruktoren</h3>
        <p>
          <strong>
            <Link to="/trainer/6871456d5fb352c5c02a55d6" className={styles.trainerLink}>
  Mark Johnson
</Link>

          </strong>
          : Zertifizierter Krafttrainer mit Expertise in Powerlifting und Bodybuilding.
        </p>

        <h3>Anforderungen</h3>
        <p>
          Tragen Sie geeignete Sportkleidung und bringen Sie eine Wasserflasche mit.
          Gewichtheberhandschuhe sind empfehlenswert.
        </p>

        <Link to="/signup">
          <button className={styles.signupBtn}>
            Für Gewichtheben anmelden
          </button>
        </Link>
      </section>
    </div>
  );
};

export default WeightLiftingCourse;
