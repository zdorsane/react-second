import React from "react";
import "./Myhero.css";

import plant from "../../assets/plant.png";
import arrowLeft from "../../assets/arrowLeft.png";
import arrowRight from "../../assets/arrowRight.png";
import bgkplant from "../../assets/bgkplant.png";
import natural from "../../assets/natural.jpg";
import artificiel from "../../assets/artificiel.jpg";
import artificiell from "../../assets/artificiell.jpg";
import PlantCard from "../PlantCard/PlantCard";
import large from "../../assets/large.png";
import fast from "../../assets/fast.png";
import call from "../../assets/call.png";

function Myhero() {
  return (
    <>
      {/* === SECTION HERO === */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
            <h1>
              Buy your <br />
              dream plants
            </h1>

            <div className="stats">
              <div className="stat">
                <h2>50+</h2>
                <p>Plant Species</p>
              </div>
              <div className="separator"></div>
              <div className="stat">
                <h2>100+</h2>
                <p>Customers</p>
              </div>
            </div>

            <div className="search-bar">
              <input type="text" placeholder="What are you looking for?" />
              <button>🔍</button>
            </div>
          </div>

          <div className="hero-right">
            <img
              src={bgkplant}
              alt="Background shape"
              className="plant-background"
            />
            <img src={plant} alt="Plant" className="main-plant" />
            <img src={arrowLeft} alt="Arrow Left" className="arrow-left" />
            <img src={arrowRight} alt="Arrow Right" className="arrow-right" />
          </div>
        </div>
      </section>

      {/* === SECTION BEST SELLING === */}
      <section className="best-selling-wrapper">
  <div className="best-selling-container">
    <div className="plant-card text-card">
      <h2>Best Selling Plants</h2>
      <p>
        Easiest way to healthy life <br /> by buying your favorite plants
      </p>
      <button>See more →</button>
    </div>

    <PlantCard
      image={natural}
      title="Natural Plants"
      price="P 1,400.00"
    />
    <PlantCard
      image={artificiel}
      title="Artificial Plants"
      price="P 900.00"
    />
    <PlantCard
      image={artificiell}
      title="Artificial Plants"
      price="P 3,500.00"
    />
  </div>
</section>

      {/* === SECTION ABOUT US === */}
      <section className="about-section">
        <h2 className="about-title">About Us</h2>
        <p className="about-subtitle">
          Order now and appreciate the beauty of nature
        </p>

        <div className="about-cards">
          <div className="about-card">
            <div className="icon-circle">
              <img src={large} alt="Large Assortment" />
            </div>
            <h3>Large Assortment</h3>
            <p>
              We offer many different types of products with fewer variations in
              each category.
            </p>
          </div>

          <div className="about-card">
            <div className="icon-circle">
              <img src={fast} alt="Fast Shipping" />
            </div>
            <h3>Fast & Free Shipping</h3>
            <p>
              4-day or less delivery time, free shipping and an expedited
              delivery option.
            </p>
          </div>

          <div className="about-card">
            <div className="icon-circle">
              <img src={call} alt="24/7 Support" />
            </div>
            <h3>24/7 Support</h3>
            <p>
              Answers to any business-related inquiry available 24/7 and in
              real-time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Myhero;
