import React from "react";
import "./Footer.css";

import facebookIcon from "../../assets/facebook.png";
import instagramIcon from "../../assets/instagram.png";
import twitterIcon from "../../assets/twitter.png";
import circle from "../../assets/circle.png"; // ✅ image du cercle

function Footer() {
  return (
    <section className="footer-section">
      <div className="footer-container">
        {/* Colonne gauche */}
        <div className="footer-left">
          <h2 className="footer-logo">GREENMIND</h2>
          <p className="footer-description">
            We help you find <br /> your dream plant
          </p>

          {/* Icônes sociales avec cercles */}
          <div className="footer-socials">
            <div className="icon-wrapper">
              <img src={circle} alt="circle" className="circle-bg" />
              <img src={facebookIcon} alt="Facebook" />
            </div>
            <div className="icon-wrapper">
              <img src={circle} alt="circle" className="circle-bg" />
              <img src={instagramIcon} alt="Instagram" />
            </div>
            <div className="icon-wrapper">
              <img src={circle} alt="circle" className="circle-bg" />
              <img src={twitterIcon} alt="Twitter" />
            </div>
          </div>

          <p className="footer-copy">
            2023 all Right Reserved Term of use GREENMIND
          </p>
        </div>

        {/* Colonnes de liens */}
        <div className="footer-links">
          <div className="footer-column">
            <h4>Information</h4>
            <ul>
              <li>About</li>
              <li>Product</li>
              <li>Blog</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li>Community</li>
              <li>Career</li>
              <li>Our story</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Contact</h4>
            <ul>
              <li>Getting Started</li>
              <li>Pricing</li>
              <li>Resources</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Footer;
