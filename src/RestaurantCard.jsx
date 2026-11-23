// src/RestaurantCard.jsx
import React from 'react';

function RestaurantCard({resName, cuisine, starRating, deliveryTime}) {
  return (
    <div className="res-card">
      <img
        className="res-logo"
        src='https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2026/1/22/368db9b8-e1bb-4976-9fb7-f7fdd9a7351b_c2683dea-f2a0-4d87-954e-a7b69d8eae56.JPG'
        alt="Biryani"
      />
      <h3>{resName}</h3>
      <h4>{cuisine}</h4>
      <div className="res-details">
        <span>⭐ {starRating}</span>
        <span>• {deliveryTime}</span>
      </div>
    </div>
  );
}

export default RestaurantCard;