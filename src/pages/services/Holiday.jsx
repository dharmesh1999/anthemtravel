import React from "react";
import "./service.css";
import LatestBlogs from "../../components/LatestBlogs";
import ServiceWeOfferCard from "../../components/ServiceWeOfferCard";
import { IMAGE_BASE_URL } from "../../utility/constraints";
import ScrollToTop from "../../components/ScrollToTop";

function Holiday() {
  return (
    <div className="service-page">
      <ScrollToTop />
      <div className="service-hero holiday-hero">
        <div className="content">
          <img
            src={IMAGE_BASE_URL + "services/relaxed_sticker.png"}
            alt="Holiday Sticker image"
          />
          <h1>Personalized Holiday Packages for Every Traveler</h1>
          <p>
            From luxury getaways to adventure-filled vacations, we craft
            tailored holiday experiences with flights, hotels, and activities.
          </p>
          <button>Book a Consultation</button>
        </div>
      </div>

      {/* our services */}

      <div className="our-services-section">
        <img
          src={IMAGE_BASE_URL + "services/our_services_sticker.png"}
          alt=" service sticker image"
        />
        <h2>Services We Offer</h2>
        <div className="service-cards">
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/holiday_card_1_icon.png"}
            heading="Customized HolidayPackages"
            text="Tailor-made travel plans to match your preferences, budget, and dream destinations."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/holiday_card_2_icon.png"}
            heading="Flight & Hotel Bookings"
            text="Hassle-free reservations with exclusive deals on flights and luxury stays."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/holiday_card_3_icon.png"}
            heading="Visa & Travel Assistance"
            text="Complete support for visa applications, documentation, and entry formalities."
          />
        </div>
        <div className="service-cards section-2">
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/holiday_card_4_icon.png"}
            heading="Guided Tours & Experiences"
            text="Expert-led sightseeing tours, adventure activities, and cultural explorations."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/holiday_card_5_icon.png"}
            heading="Cruise & Luxury Travel"
            text="Premium cruise packages and luxury escapes for a stress-free, indulgent vacation."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/holiday_card_6_icon.png"}
            heading="24/7 Travel Support"
            text="Round-the-clock assistance to ensure a smooth and worry-free holiday experience."
          />
        </div>
      </div>

      {/* process section */}
      <div className="process-section">
        <img
          src={IMAGE_BASE_URL + "services/process_sticker.png"}
          alt="process sticker image"
        />
        <h3>How It Works</h3>
        <p>
          Our simple four-step process ensures a stress-free and memorable
          holiday experience.
        </p>
        <div className="process-cards">
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/holiday_process_1_icon.png"}
                alt="holiday process icon "
              />
            </div>
            <h4>Share Your Travel Preferences</h4>
            <p>Tell us your dream destination, budget, and travel dates.</p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/holiday_process_2_icon.png"}
                alt="holiday process icon "
              />
            </div>
            <h4>Get a Tailored Holiday Plan</h4>
            <p>
              Receive personalized itinerary options, including flights, hotels,
              and activities.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/holiday_process_3_icon.png"}
                alt="holiday process icon "
              />
            </div>
            <h4>Book & Get Ready</h4>
            <p>
              Confirm your reservations and access all travel details on our
              platform.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/holiday_process_4_icon.png"}
                alt="holiday process icon "
              />
            </div>
            <h4>Enjoy a Perfect Vacation!</h4>
            <p>
              Relax and explore while we take care of all the details, with 24/7
              support.
            </p>
          </div>
        </div>
      </div>

      {/* latest blogs */}
      <LatestBlogs />
    </div>
  );
}

export default Holiday;
