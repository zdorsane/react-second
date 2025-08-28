import React from "react";
import "./Categories.css";

import naturalImg from "../../assets/naturalImg.png";
import accessoriesImg from "../../assets/accessoriesImg.png";
import artificialImg from "../../assets/artificialImg.jpg";

function Categories() {
  return (
    <section className="categories-section">
      <div className="categories-inner">
        <h2 className="section-title">Categories</h2>
        <p className="section-subtitle">Find what you are looking for</p>

        <div className="category-cards">
          {/* Carte 1 */}
          <div className="category-card">
            <img src={naturalImg} alt="Natural Plants" />
            <p className="category-label">Natural Plants</p>
          </div>

          {/* Carte 2 (centrée, avec description en 2 lignes) */}
          <div className="category-card">
            <img src={accessoriesImg} alt="Plant Accessories" />
            <p className="category-label">Plant Accessories</p>
            <p className="category-description">
              Horem ipsum dolor sit amet,<br />
              consectetur adipiscing elit.
            </p>
            <button className="explore-button">Explore →</button>
          </div>

          {/* Carte 3 */}
          <div className="category-card">
            <img src={artificialImg} alt="Artificial Plants" />
            <p className="category-label">Artificial Plants</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Categories;
