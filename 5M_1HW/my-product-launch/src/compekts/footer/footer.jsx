import React from "react";
import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__logo">ModernLaunch</div>
        <ul className="footer__links">
          <li><a href="#about">About</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <p className="footer__copy">© 2025 ModernLaunch. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
