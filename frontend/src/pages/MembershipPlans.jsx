import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/membership.module.css";

const MembershipPlans = () => {
  const navigate = useNavigate();

  const handleJoin = (plan) => {
    navigate(`/signup?plan=${plan}`);
  };

  const plans = [
    {
      name: "Basis Plan",
      description: "Perfekt für Anfänger, die Zugang zu allen grundlegenden Einrichtungen wünschen.",
      price: "€30/Monat",
      id: "basic",
      benefits: [
        "Zugang zu Fitnessgeräten",
        "Gruppenkurse",
        "Freie Trainingszeiten"
      ]
    },
    {
      name: "Standard Plan",
      description: "Ideal für regelmäßige Mitglieder, die zusätzliche Vorteile suchen.",
      price: "€50/Monat",
      id: "standard",
      benefits: [
        "Zugang zu Fitnessgeräten",
        "Gruppenkurse",
        "Eine persönliche Trainingseinheit pro Monat",
        "Zugang zur Sauna"
      ]
    },
    {
      name: "Premium Plan",
      description: "Am besten für diejenigen, die umfassenden Zugang und Premium-Dienste wünschen.",
      price: "€70/Monat",
      id: "premium",
      benefits: [
        "Alle Vorteile des Standard Plans",
        "Unbegrenzte persönliche Trainingseinheiten",
        "Ernährungs- und Wellnessprogramme",
        "Priorisierte Kursbuchung"
      ]
    }
  ];

 
  return (
    <main>
      {/* Mitgliedschaftspläne */}
      <section className={styles.membershipPlans}>
        <div className={styles.membershipContainer}>
          <h1>Unsere Mitgliedschaftspläne</h1>
          <div className={styles.plans}>
            {plans.map((plan) => (
              <div className={styles.plan} key={plan.id}>
                <h2>{plan.name}</h2>
                <p>{plan.description}</p>
                <ul>
                  {plan.benefits.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                  ))}
                </ul>
                <p className={styles.price}>{plan.price}</p>
                <button
                  className={styles.joinBtn}
                  onClick={() => handleJoin(plan.id)}
                >
                  Jetzt beitreten
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* So werden Sie Mitglied */}
      <section className={styles.joinUs}>
        <div className={styles.joinUsContent}>
          <div className={styles.membershipContainer}>
            <h2>So werden Sie Mitglied</h2>
            <p>
              Die Anmeldung für eine Mitgliedschaft ist einfach! Folgen Sie diesen
              einfachen Schritten:
            </p>
            <ol>
              <li>Wählen Sie den Mitgliedschaftsplan, der am besten zu Ihren Bedürfnissen passt.</li>
              <li>Klicken Sie auf den Button "Jetzt beitreten".</li>
              <li>Füllen Sie das Anmeldeformular aus.</li>
              <li>Besuchen Sie unser Fitnessstudio, um Ihre Anmeldung abzuschließen.</li>
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MembershipPlans;