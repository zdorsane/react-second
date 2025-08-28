import React from "react";
import "./PlantCard.css";

function PlantCard({ image, title, price }) {
  return (
    <div className="plant-card">
      <img src={image} alt={title} />
      <p>{title}</p>
      <p>{price}</p>
    </div>
  );
}

export default PlantCard;
