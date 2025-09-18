import React from "react";
import styles from "../styles/classes.module.css";
import { Link } from "react-router-dom";

const CoursesPage = () => (
  <main className={styles.pageWrapper}>
    {/* Hero Section */}
    <section className={styles.heroSection}>
      <div className={styles.heroContainer}>
        <h1>Erkunden Sie Unsere Kurse</h1>
        <p>
          Entdecken Sie eine Vielzahl von Kursen, die auf Ihre Fitnessziele zugeschnitten sind.
        </p>
      </div>
    </section>

    {/* Weight Lifting */}
    <section className={styles.classSection}>
      <div className={styles.classContainer}>
        <h2>
          <Link to="/weight-lifting" className={styles.classLink}>
            Gewichtheben
          </Link>
        </h2>
        <p>
          Nehmen Sie an unseren Gewichtheben-Kursen teil, um unter der Anleitung von Expertentrainern Kraft und Muskelmasse aufzubauen.
        </p>
        <img src="/images/Weight Lifting Class.jpg" alt="Gewichtheben-Kurs" className={styles.classImage} />
      </div>
    </section>

    {/* Yoga */}
    <section className={styles.classSection}>
      <div className={styles.classContainer}>
        <h2>
          <Link to="/yoga" className={styles.classLink}>
            Yoga
          </Link>
        </h2>
        <p>
          Verbessern Sie Ihre Flexibilität, Balance und Achtsamkeit mit unseren Yoga-Kursen, die für alle Niveaus geeignet sind.
        </p>
        <img src="/images/Yoga Class.jpg" alt="Yoga-Kurs" className={styles.classImage} />
      </div>
    </section>

    {/* Cardio */}
    <section className={styles.classSection}>
      <div className={styles.classContainer}>
        <h2>
          <Link to="/cardio" className={styles.classLink}>
            Cardio
          </Link>
        </h2>
        <p>
          Bringen Sie Ihr Herz in Schwung mit unseren Cardio-Kursen, die intensive Workouts und Aerobic-Übungen bieten.
        </p>
        <img src="/images/Cardio Class.jpg" alt="Cardio-Kurs" className={styles.classImage} />
      </div>
    </section>
  </main>
);

export default CoursesPage;
