import React from "react";

function ServiceWeOfferCard({ image, heading, text }) {
  return (
    <div className="service-we-offer-card">
      <img src={image} alt="service card image" />
      <div className="content">
        <h4>{heading}</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default ServiceWeOfferCard;
