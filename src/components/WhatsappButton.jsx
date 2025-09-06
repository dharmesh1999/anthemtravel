import React from "react";
import whatsappImg from "../assets/whatsapp-toggle.png";
import { WHATSAPP_NUMBER } from "../utility/constraints";

function WhatsappButton() {
  const handleClick = () => {
    // Open WhatsApp chat in new tab/window using wa.me link
    const url = `https://wa.me/${WHATSAPP_NUMBER}`;
    window.open(url, "_blank");
  };

  return (
    <button
      className="whatsapp-toggle"
      onClick={handleClick}
      aria-label="Chat on WhatsApp"
    >
      <img src={whatsappImg} alt="WhatsApp" />
    </button>
  );
}

export default WhatsappButton;
