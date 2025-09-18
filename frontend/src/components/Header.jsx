import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styles from '../styles/header.module.css';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  // Dynamischer Konto-Link je nach Rolle
  const accountLink = user?.role === "admin" ? "/admin" : "/user-account";

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.fitnessgoLink}>FitnessGO</Link>

      <nav>
        <ul className={styles.navBar}>
          <li>
            <Link to="/about" className={location.pathname === '/about' ? styles.active : ''}>Über Uns</Link>
          </li>

          <li className={styles.dropdown}>
            <Link to="/classes" className={`${styles.dropbtn} ${location.pathname === '/classes' ? styles.active : ''}`}>Kurse</Link>
            <div className={styles.dropdownContent}>
              <Link to="/yoga">Yoga</Link>
              <Link to="/weight-lifting">Gewichtheben</Link>
              <Link to="/cardio">Cardio</Link>
            </div>
          </li>

          <li>
            <Link to="/special-offers" className={location.pathname === '/special-offers' ? styles.active : ''}>Sonderangebote</Link>
          </li>

          <li>
            <Link to="/membership" className={location.pathname === '/membership' ? styles.active : ''}>Mitgliedschaft</Link>
          </li>

          <li>
     <Link to="/challenges" className={location.pathname === '/challenges' ? styles.active : ''}>
      Challenges
   </Link>
    </li>


          <li>
            <Link to="/contact" className={location.pathname === '/contact' ? styles.active : ''}>Kontakt</Link>
          </li>

          {user ? (
            <>
              <li><Link to={accountLink}>Konto</Link></li>
              <li><button onClick={handleLogout} className={styles.logoutButton}>Abmelden</button></li>
            </>
          ) : (
            <>
              <li><Link to="/signin">Anmelden</Link></li>
              <li><Link to="/signup">Registrieren</Link></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
