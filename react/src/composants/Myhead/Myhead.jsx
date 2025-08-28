import React from "react";
import "./Myhead.css";

import LOGO from "../../assets/LOGO.png";
import LINE1 from "../../assets/Line 1.png"; // ⚠️ nom avec espace = à éviter !
import filterright from "../../assets/filterright.png";
import panier from "../../assets/panier.png";
import person from "../../assets/person.png";

function Myhead() {
  return (
    <div className="head">
      <div className="left">
        <img src={LOGO} alt="LOGO" />

        <ul>
          <li>Home</li>
          <li>Product</li>
          <li>About Us</li>
        </ul>
      </div>

      <div className="right">
        <img src={panier} alt="panier" />
        <img src={person} alt="person" />
        <img src={LINE1} alt="line" />
        <img src={filterright} alt="filterright" />
      </div>
    </div>
  );
}

export default Myhead;
