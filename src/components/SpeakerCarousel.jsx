import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./carousel.css";
import { speakersData } from "../utility/constraints";

const SpeakerCarousel = () => {
  const sliderRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const settings = {
    centerMode: false,
    centerPadding: "20px",
    slidesToShow: 5,
    autoplay: true,
    autoplaySpeed: 3000,
    infinite: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          centerPadding: "40px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          centerPadding: "20px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
          centerPadding: "10px",
        },
      },
    ],
  };

  const handleHover = (index) => {
    sliderRef.current.slickGoTo(index);
  };

  return (
    <div className="carousel-container">
      <Slider ref={sliderRef} {...settings}>
        {speakersData.map((speaker, index) => (
          <div
            key={speaker.id}
            className={`speaker-card ${
              index === activeSlide ? "active-card" : ""
            }`}
            onMouseEnter={() => handleHover(index)}
          >
            <div className="speaker-image-wrapper">
              <img
                src={speaker.image}
                alt={speaker.name}
                className="speaker-image"
              />
              <div className="card-info">
                <h3 className="speaker-name">{speaker.name}</h3>
                <p className="speaker-role">{speaker.role}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default SpeakerCarousel;
