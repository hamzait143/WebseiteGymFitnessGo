import React, { useState, useContext } from "react";
import styles from "../styles/signin.module.css";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useContext(AuthContext);
  const params = new URLSearchParams(location.search);
  const redirect = params.get("redirect") || "/user-account";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:10063/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.token && data.user) {
        //  user + token werden zusammen gespeichert
        login({ user: data.user, token: data.token });

        //  Rolle prüfen und navigieren
        if (data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate(redirect);
        }
      } else {
        setMessage(data.error || data.message || "Login failed. Please try again.");
      }
    } catch (err) {
      setMessage("A network error occurred. Please try again later.");
    }
  };
  return (
    <div className={styles.wrapper}>
      <main className={styles.main}>
        <section className={styles.signInSection}>
          <h1 className={styles.heading}>Welcome Back!</h1>
          <p className={styles.subtext}>Log in to your account to continue.</p>

          {message && <div className={styles.errorMessage}>{message}</div>}

          <form onSubmit={handleSubmit} autoComplete="off">
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email *</label>
              <input
                type="email"
                id="email"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                autoComplete="username"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>Password *</label>
              <input
                type="password"
                id="password"
                value={password}
                required
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className={styles.button}>Sign In</button>
          </form>

          <p className={styles.registerText}>
            No account?{" "}
            <Link to="/signup" className={styles.link}>Register now</Link>
          </p>
        </section>
      </main>
    </div>
  );
};

export default SignIn;
