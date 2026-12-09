import React from 'react';
import { CDN_URL } from './mockData.jsx'

function RestaurantCard(props) {

  const { resData } = props;
  const { cloudinaryImageId, name, cuisines, avgRating, costForTwo, sla, } = resData?.info;

  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={CDN_URL + cloudinaryImageId}
      />
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <div className="res-details">
        <span>⭐ {avgRating}</span>
        <span>{costForTwo}</span>
        <span>• {sla?.deliveryTime} mins</span>
      </div>
    </div>
  );
}

export default RestaurantCard;