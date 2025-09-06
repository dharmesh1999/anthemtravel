import React, { useEffect, useState } from "react";
import { IMAGE_BASE_URL, testimonials } from "../utility/constraints";
function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(2);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section className="testimonials-section container">
      <div className="intro">
        <img
          src={IMAGE_BASE_URL + "images/testimonials.png"}
          alt="testimonials sticker image"
        />
        <h3>What Our Clients Say</h3>
        <p>
          Businesses rely on us for seamless trade fair travel, ensuring
          stress-free journeys and successful events. Our end-to-end services
          help professionals focus on networking, growth, and new opportunities
          while we take care of the logistics.
        </p>
      </div>
      <div className="testimonial-container">
        <div className="testimonial-slider">
          {testimonials.map((testimonial, index) => {
            const position =
              index === activeIndex
                ? "center"
                : index ===
                  (activeIndex - 1 + testimonials.length) % testimonials.length
                ? "left-1"
                : index ===
                  (activeIndex - 2 + testimonials.length) % testimonials.length
                ? "left-2"
                : index === (activeIndex + 1) % testimonials.length
                ? "right-1"
                : "right-2";

            return (
              <div key={index} className={`testimonial-item ${position}`}>
                <img src={testimonial.image} alt={testimonial.name} />
              </div>
            );
          })}
        </div>
        <div className="testimonial-review">
          <div className="review">
            <img
              className="start"
              src={IMAGE_BASE_URL + "images/double_quote_start.png"}
              alt="double quote start"
            />
            <p>“{testimonials[activeIndex].review}”</p>
            <img
              className="end"
              src={IMAGE_BASE_URL + "images/double_quote_end.png"}
              alt="double quote end"
            />
          </div>
          <h4>{testimonials[activeIndex].name}</h4>
          <h5>{testimonials[activeIndex].clientType}</h5>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
