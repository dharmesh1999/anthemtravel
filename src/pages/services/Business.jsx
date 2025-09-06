import React from "react";
import "./service.css";
import LatestBlogs from "../../components/LatestBlogs";
import ServiceWeOfferCard from "../../components/ServiceWeOfferCard";
import { IMAGE_BASE_URL } from "../../utility/constraints";
import ScrollToTop from "../../components/ScrollToTop";

function Business() {
  return (
    <div className="service-page">
      <ScrollToTop />
      <div className="service-hero business-hero">
        <div className="content">
          <img
            src={IMAGE_BASE_URL + "services/business_sticker.png"}
            alt="Business Sticker image"
          />
          <h1>Tailored Business Tours for Corporate Excellence</h1>
          <p>
            Customized business tours with curated itineraries, exclusive
            corporate rates, and seamless logistics for productive travel
            experiences.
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
            image={IMAGE_BASE_URL + "services/business_card_1_icon.png"}
            heading="Corporate Flight & Hotel Bookings"
            text="Seamless reservations at exclusive corporate rates with premium
              travel options"
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/business_card_2_icon.png"}
            heading="Visa & Travel Documentation"
            text="Quick and hassle-free visa processing with expert guidance for
              international business trips."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/business_card_3_icon.png"}
            heading="Customized Itineraries"
            text="Personalized travel schedules with real-time updates and digital
              accessibility."
          />
        </div>
        <div className="service-cards section-2">
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/business_card_4_icon.png"}
            heading="Expense & Compliance Management"
            text="Integrated tracking and reporting tools for budget control and
              policy adherence."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/business_card_5_icon.png"}
            heading="Executive & VIP Travel"
            text=" Premium arrangements with luxury accommodations, priority
              check-ins, and concierge support."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/business_card_6_icon.png"}
            heading="Group Business Travel"
            text=" Tailored travel solutions for corporate delegations, networking
              events, and business roadshows."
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
          Our streamlined four-step process ensures a hassle-free and efficient
          business tour experience.
        </p>
        <div className="process-cards">
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/business_process_1_icon.png"}
                alt="business process icon "
              />
            </div>
            <h4>Share Your Travel Plan</h4>
            <p>
              Provide details about your business trip, including destinations,
              schedule, and preferences.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/business_process_2_icon.png"}
                alt="business process icon "
              />
            </div>
            <h4>Receive Tailored Itineraries</h4>
            <p>
              Get customized travel plans with the best flight, hotel, and
              transport options.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/business_process_3_icon.png"}
                alt="business process icon "
              />
            </div>
            <h4>Confirm & Manage Bookings</h4>
            <p>
              Secure your reservations and access all trip details through our
              platform.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/business_process_4_icon.png"}
                alt="business process icon "
              />
            </div>
            <h4>Travel with Confidence!</h4>
            <p>
              Enjoy a smooth business trip with 24/7 support and real-time
              assistance
            </p>
          </div>
        </div>
      </div>

      {/* latest blogs */}
      <LatestBlogs />
    </div>
  );
}

export default Business;
