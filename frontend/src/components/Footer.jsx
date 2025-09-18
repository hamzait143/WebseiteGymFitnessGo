import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p>
          &copy; {currentYear} FitnessGO. Alle Rechte vorbehalten. |{" "}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
