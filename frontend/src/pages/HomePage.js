import React, { useEffect, useState } from "react";
import styles from "../styles/test.module.css";


const HomePage = () => {

  // --- Trial Training Form ---
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    desiredDate: "",
    desiredTime: "",
  });
  const [formMessage, setFormMessage] = useState("");

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormMessage("Anfrage erfolgreich abgeschickt! (not really)");
    setForm({
      name: "",
      email: "",
      phone: "",
      desiredDate: "",
      desiredTime: "",
    });
  };

 

 return (
    <main className={styles.homeContainer}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContentBox}>
          <h1>Willkommen bei FitnessGO</h1>
          <p>Begleiten Sie uns und starten Sie noch heute Ihre Fitnessreise!</p>
          <button className={styles.ctaButton}>Jetzt Mitmachen</button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={styles.features}>
        {[
          {
            img: "/images/weight-lifting.jpg",
            alt: "Gewichtheben",
            title: "Gewichtheben",
            description: "Bauen Sie Kraft und Stärke mit unseren Gewichthebe-Kursen auf.",
          },
          {
            img: "/images/Yoga.jpg",
            alt: "Yoga",
            title: "Yoga",
            description: "Finden Sie Ihre Balance und innere Ruhe mit unseren Yoga-Sitzungen.",
          },
          {
            img: "/images/cardio.jpg",
            alt: "Cardio",
            title: "Cardio",
            description: "Steigern Sie Ihre Ausdauer und verbrennen Sie Kalorien mit Cardio-Workouts.",
          },
        ].map((feature, index) => (
          <article key={index} className={styles.featureCard}>
            <img src={feature.img} alt={feature.alt} />
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      {/* Membership Plans */}
      <section id="membership-plans" className={styles.plansSection}>
        <h2 className={styles.plansTitle}>Mitgliedschaftspläne</h2>
        <div className={styles.plansContainer}>
          {[
            {
              title: "Basisplan",
              price: "€29 / Monat",
              features: [
                "Zugang zu Fitnessequipment",
                "1 Gruppenkurs pro Woche",
                "Standardunterstützung",
              ],
            },
            {
              title: "Standardplan",
              price: "€49 / Monat",
              features: [
                "Zugang zu Fitnessequipment",
                "3 Gruppenkurse pro Woche",
                "Premium-Unterstützung",
              ],
            },
            {
              title: "Premiumplan",
              price: "€79 / Monat",
              features: [
                "Zugang zu Fitnessequipment",
                "Unbegrenzte Gruppenkurse",
                "Persönliche Trainingseinheiten",
              ],
            },
          ].map((plan, index) => (
            <div key={index} className={styles.plan}>
              <h3>{plan.title}</h3>
              <p>{plan.price}</p>
              <ul>
                {plan.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
              <a href="/signup">
                <button className={styles.planButton}>Anmelden</button>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className={styles.sectionWrapper}>
        <h2 className={styles.sectionTitle}>Was Unsere Mitglieder Sagen</h2>
        <div className={styles.testimonial}>
          <p>
            "FitnessGo hat mein Leben völlig verändert. Die Trainer sind fantastisch und die
            Gemeinschaft ist so unterstützend."
          </p>
          <p>- Jane Markus</p>
        </div>
        <div className={styles.testimonial}>
          <p>
            "Die Einrichtungen sind erstklassig und die Kurse sind fantastisch. Ich liebe es, ein Teil
            von FitnessGo zu sein!"
          </p>
          <p>- John Paul</p>
        </div>
      </section>

      {/* Special Offers */}
      <section id="special-offers" className={styles.sectionWrapper}>
        <h2 className={styles.sectionTitle}>Sonderangebote</h2>
        {[
          {
            title: "Sommerangebot",
            description: "Erhalten Sie diesen Sommer 20% Rabatt auf alle Mitgliedspläne!",
          },
          {
            title: "Freunde werben",
            description:
              "Empfehlen Sie einen Freund und erhalten Sie einen Monat kostenlose Mitgliedschaft.",
          },
        ].map((offer, index) => (
          <div key={index} className={styles.offer}>
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
            <a href="/special_offers">
              <button className={styles.offerButton}>Jetzt Anmelden</button>
            </a>
          </div>
        ))}
      </section>

      {/* Trial Training Form */}
      <section id="trial-training">
        <div className={styles.container}>
          <h2>Probetraining</h2>
          <p>
            Vereinbaren Sie ein Probetraining bei FitnessGO einfach, schnell und bequem über das
            Anfrageformular.
          </p>
          <form onSubmit={handleFormSubmit}>
            {["name", "email", "phone", "desiredDate", "desiredTime"].map((field) => (
              <div key={field} className={styles.formGroup}>
                <label htmlFor={field}>
                  {field === "desiredDate"
                    ? "Gewünschtes Datum *"
                    : field === "desiredTime"
                    ? "Gewünschte Uhrzeit *"
                    : field.charAt(0).toUpperCase() + field.slice(1) + " *"}
                </label>
                <input
                  type={
                    field.includes("Date")
                      ? "date"
                      : field.includes("Time")
                      ? "time"
                      : field === "email"
                      ? "email"
                      : "text"
                  }
                  id={field}
                  name={field}
                  value={form[field]}
                  required
                  onChange={handleFormChange}
                />
              </div>
            ))}
            <button type="submit" className={styles.submitButton}>
              Probetraining Anfragen
            </button>
          </form>
          {formMessage && <div className={styles.formMessage}>{formMessage}</div>}
        </div>
      </section>

      {/* Address and Opening Hours */}
      <section id="address-opening-hours">
        <div className={styles.container}>
          <div className={styles.address}>
            <h2>Adresse</h2>
            <p>
              FitnessGO Erfurt<br />
              Kösener Straße 24<br />
              99084 Erfurt
            </p>
          </div>
          <div className={styles.openingHours}>
            <h2>Öffnungszeiten</h2>
            <p>
              Montag - Freitag: 7:00 - 22:00 Uhr<br />
              Samstag - Sonntag: 9:00 - 20:00 Uhr
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;