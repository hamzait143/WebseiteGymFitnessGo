import React from "react";
import styles from "../styles/AboutUs.module.css";

const About = () => {
  return (
    <main className={styles.aboutMain}>
      {/* Hero Section */}
      <section aria-label="Hero Section" className={styles.heroSection}>
        <div className={styles.heroContainer}>
          <h1 className={styles.heroTitle}>Willkommen bei FitnessGO</h1>
          <p className={styles.heroSubtitle}>Ihr ultimativer Ort für Fitness und Wohlbefinden.</p>
        </div>
      </section>

      {/* Mission Section */}
      <section aria-label="Mission Statement" className={styles.section}>
        <div className={styles.sectionContainer}>
          <h2 className={styles.sectionTitle}>Unsere Mission</h2>
          <p>
            Bei FitnessGO ist es unsere Mission, Einzelpersonen zu befähigen, ihre Fitnessziele durch personalisierte Trainingsprogramme, hochmoderne Einrichtungen und eine unterstützende Gemeinschaftsatmosphäre zu erreichen.
          </p>
          <p>
            Wir glauben daran, das allgemeine Wohlbefinden zu fördern, indem wir eine Vielzahl von Fitnesskursen anbieten, fachkundige Anleitung von zertifizierten Trainern geben und innovative Geräte bereitstellen.
          </p>
        </div>
      </section>

      {/* History Section */}
      <section aria-label="Company History" className={styles.section}>
        <div className={styles.sectionContainer}>
          <h2 className={styles.sectionTitle}>Unsere Geschichte</h2>
          <p>
            FitnessGO wurde 2010 gegründet, um ein gemeinschaftszentriertes Fitnessparadies für alle Fitnessstufen zu schaffen.
            Was als kleines, familiengeführtes Studio begann, hat sich zu einer hochmodernen Einrichtung mit inklusiver Atmosphäre entwickelt.
          </p>
          <p>
            Unser Engagement für personalisiertes Training und eine unterstützende Gemeinschaft bleibt unerschütterlich.
          </p>
        </div>
      </section>

      {/* Trainers Section */}
      <section aria-label="Meet Our Trainers" className={styles.section}>
        <div className={styles.sectionContainer}>
          <h2 className={styles.sectionTitle}>Unsere Trainer</h2>
          <div className={styles.trainerWrapper}>
            <article className={styles.trainerCard}>
              <img src="/images/trainer1.jpg" alt="Trainer Salim Ahmed, Spezialist für Gewichtheben und Krafttraining" />
              <h3>Salim Ahmed</h3>
              <p>Spezialist für Gewichtheben und Krafttraining.</p>
            </article>
            <article className={styles.trainerCard}>
              <img src="/images/trainer2.jpg" alt="Trainer Jane Smith, Expertin für Yoga und Flexibilitätstraining" />
              <h3>Jane Smith</h3>
              <p>Expertin für Yoga und Flexibilitätstraining.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section aria-label="Facilities Overview" className={styles.section}>
        <div className={styles.sectionContainer}>
          <h2 className={styles.sectionTitle}>Unsere Einrichtungen</h2>
          <ul className={styles.facilityList}>
            <li><strong>Modernste Ausrüstung:</strong> Neueste Fitness-Technologie für alle Trainingsarten.</li>
            <li><strong>Spezialisierte Fitnessbereiche:</strong> Bereiche für Gewichtheben, Yoga und Cardio-Workouts.</li>
            <li><strong>Gruppenfitnesskurse:</strong> Vielfältige Kurse von HIIT bis Yoga mit erfahrenen Trainern.</li>
            <li><strong>Personal Training:</strong> Individuelle Trainingspläne für schnellere Zielerreichung.</li>
          </ul>
        </div>
      </section>
    </main>
  );
};

export default About;
