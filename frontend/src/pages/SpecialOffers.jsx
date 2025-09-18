import React from "react";
import styles from "../styles/SpecialOffers.module.css";
import { Link } from "react-router-dom";

const SpecialOffers = () => (
  <main className={styles.main}>
    <div className={styles.container}>
      <section>
        <h2 className={styles.heading}>Sonderangebote</h2>

        <div className={styles.offer}>
          <h3>Angebot 1: Rabattierte Mitgliedschaft</h3>
          <p>
            Erhalten Sie 20% Rabatt auf Jahresmitgliedschaftsabonnements! Angebot nur für begrenzte Zeit.
          </p>
          <Link to="/signup" className={styles.btnSignup}>
            Anmelden
          </Link>
        </div>

        <div className={styles.offer}>
          <h3>Angebot 2: Personal Training Paket</h3>
          <p>
            Melden Sie sich für 10 Personal Training-Sitzungen an und erhalten Sie 2 Sitzungen kostenlos!
          </p>
          <Link to="/signup" className={styles.btnSignup}>
            Anmelden
          </Link>
        </div>

        <div className={styles.offer}>
          <h3>Angebot 3: Gruppenkurse</h3>
          <p>
            Nehmen Sie an einem Gruppenkurs teil und bringen Sie einen Freund kostenlos bei Ihrem ersten Besuch mit.
          </p>
          <Link to="/signup" className={styles.btnSignup}>
            Anmelden
          </Link>
        </div>
      </section>
    </div>
  </main>
);

export default SpecialOffers;
