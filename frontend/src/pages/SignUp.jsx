import React, { useState } from "react";
import styles from "../styles/signUp.module.css";
import { useNavigate, Link } from "react-router-dom";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [membership_plan, setMembershipPlan] = useState("basic");
  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const togglePasswordVisibility = () => setShowPassword((v) => !v);
  const toggleConfirmVisibility = () => setShowConfirm((v) => !v);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Die Passwörter stimmen nicht überein.");
      return;
    }
    if (!agree) {
      setMessage("Bitte stimmen Sie den Nutzungsbedingungen zu.");
      return;
    }

    try {
      const res = await fetch("http://localhost:10063/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          email,
          password,
          membership_plan,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Registrierung erfolgreich!");
        navigate("/signin");
      } else {
        setMessage(data.error || "Registration failed.");
      }
    } catch (err) {
      setMessage("Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.");
    }
  };

  return (
    <main className={styles.signUpWrapper}>
      <section className={styles.signUpForm}>
        <h2>Anmeldung</h2>
        {message && <div className={styles.errorMessage}>{message}</div>}

        <form onSubmit={handleSubmit} autoComplete="off">
          <label htmlFor="username">Benutzername *</label>
          <input
            type="text"
            id="username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label htmlFor="email">E-Mail *</label>
          <input
            type="email"
            id="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
          />

          <label htmlFor="password">Passwort *</label>
          <div className={styles.passwordContainer}>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
            <label className={styles.showPassword}>
              <input
                type="checkbox"
                checked={showPassword}
                onChange={togglePasswordVisibility}
              />
              <span>Anzeigen</span>
            </label>
          </div>

          <label htmlFor="confirm-password">Passwort bestätigen *</label>
          <div className={styles.passwordContainer}>
            <input
              type={showConfirm ? "text" : "password"}
              id="confirm-password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
            />
            <label className={styles.showPassword}>
              <input
                type="checkbox"
                checked={showConfirm}
                onChange={toggleConfirmVisibility}
              />
              <span>Anzeigen</span>
            </label>
          </div>

          <label htmlFor="membership">Mitgliedschaftsplan *</label>
          <select
            id="membership"
            required
            value={membership_plan}
            onChange={(e) => setMembershipPlan(e.target.value)}
          >
            <option value="basic">Basic - 1 Monat (€30)</option>
            <option value="standard">Standard - 3 Monate (€80)</option>
            <option value="premium">Premium - 12 Monate (€300)</option>
          </select>

          <div className={styles.terms}>
            <input
              type="checkbox"
              id="agree"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              required
            />
            <label htmlFor="agree">
              Ich stimme den <Link to="/tos">Nutzungsbedingungen</Link> und der{" "}
              <Link to="/privacy">Datenschutzerklärung</Link> zu
            </label>
          </div>

          <button type="submit">Registrieren</button>
        </form>
      </section>
    </main>
  );
};

export default SignUp;
