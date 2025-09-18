import React, { useState } from "react";
import styles from "../styles/contact.module.css";

const ContactPage = () => {
  // Contact form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Sports API state
  const [sportsResults, setSportsResults] = useState([]);
  const [selectedPlaceDetails, setSelectedPlaceDetails] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(false);
    setError("");

    try {
      const res = await fetch("http://localhost:10065/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        const data = await res.json();
        setError(data.error || "Unknown error occurred");
      }
    } catch (err) {
      setError("Network error or server unreachable.");
    }
  };

  // Sports API methods
  const BASE_URL = "http://194.94.204.12:10074";


 const handleFindParks = async () => {
  try {
    const response = await fetch("http://194.94.204.12:10074/sports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        zipCode: "10115",
        radius: 5,
        type: "calisthenics",
        useGooglePlaces: true,
        query: "calisthenics park",
      }),
    });

    const data = await response.json();
    console.log("Parks response:", data);
    setSportsResults(data.places || data); 
  } catch (err) {
    console.error("Error fetching sports places:", err);
  }
};


  const handlePlaceClick = async (placeId) => {
    try {
      const response = await fetch(`${BASE_URL}/sports/place/${placeId}`);
      const data = await response.json();
      setSelectedPlaceDetails(data);
    } catch (err) {
      console.error("Error fetching place details:", err);
    }
  };

  return (
    <main className={styles.main}>
      <section className={styles.infoSection}>
        <h2>Kontaktinformationen</h2>
        <p><strong>Adresse:</strong> FitnessGO Erfurt, Kösener Straße 24, 99084 Erfurt</p>
        <p><strong>Telefon:</strong> +123 456 789 694</p>
        <p><strong>Email:</strong> FitnessGO@gmail.de</p>
      </section>

      <section className={styles.formSection}>
        <h2>Schreiben Sie uns eine Nachricht</h2>

        {submitted && (
          <p className={styles.successMessage}>Nachricht erfolgreich gesendet!</p>
        )}
        {error && (
          <p className={styles.errorMessage}>❌ {error}</p>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
          />

          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
          />

          <label htmlFor="subject">Betreff *</label>
          <input
            type="text"
            id="subject"
            name="subject"
            required
            value={form.subject}
            onChange={handleChange}
          />

          <label htmlFor="message">Nachricht *</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            value={form.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit">Nachricht senden</button>
        </form>
      </section>

      <section className={styles.mapSection}>
        <h2>Finden Sie uns</h2>
        <div className={styles.mapWrapper}>
          <iframe
            title="Google Maps"
            src="https://www.google.com/maps/embed?..."
            frameBorder="0"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </section>

      <section className={styles.sportsSection}>
        <h2>Calisthenics Parks in Ihrer Nähe</h2>
        <button onClick={handleFindParks}>Parks suchen</button>

        {sportsResults.length > 0 && (
          <ul>
            {sportsResults.map((place, index) => (
              <li key={index}>
                {place.name || "Unbenannter Ort"} – {place.address || place.vicinity}
                <button onClick={() => handlePlaceClick(place.placeId)}>Details</button>
              </li>
            ))}
          </ul>
        )}

        {selectedPlaceDetails && (
          <div>
            <h3>Details zum Ort</h3>
            <pre>{JSON.stringify(selectedPlaceDetails, null, 2)}</pre>
          </div>
        )}
      </section>
    </main>
  );
};

export default ContactPage;
