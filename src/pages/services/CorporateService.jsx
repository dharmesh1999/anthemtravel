import React from "react";
import "./service.css";
import LatestBlogs from "../../components/LatestBlogs";
import ServiceWeOfferCard from "../../components/ServiceWeOfferCard";
import { IMAGE_BASE_URL } from "../../utility/constraints";
import ScrollToTop from "../../components/ScrollToTop";
import Speakers from "../../components/Speakers";

function CorporateService() {
  return (
    <div className="service-page">
      <ScrollToTop />
      <div className="service-hero corporate-hero">
        <div className="content">
          <img
            src={IMAGE_BASE_URL + "services/corporate_sticker.png"}
            alt="Corporate Sticker image"
          />
          <h1>Seamless Corporate Travel Solutions for Your Business</h1>
          <p>
            Effortless booking, exclusive deals, and personalized travel
            management tailored for corporate professionals.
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
            image={IMAGE_BASE_URL + "services/corporate_card_1_icon.png"}
            heading="Flight & Hotel Bookings"
            text="Hassle-free reservations at corporate rates with premium options
              for executives."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/corporate_card_2_icon.png"}
            heading="Visa Assistance"
            text="Fast processing and expert guidance for business travel visas
              worldwide."
          />

          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/corporate_card_3_icon.png"}
            heading="Itinerary Management"
            text="Personalized travel plans with real-time updates and digital
              access."
          />
        </div>
        <div className="service-cards section-2">
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/corporate_card_4_icon.png"}
            heading="Expense Tracking"
            text="Real-time reporting and analytics to monitor and control travel
              expenses."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/corporate_card_5_icon.png"}
            heading="Group & Event Travel"
            text="Organizing corporate retreats, conferences, and team-building
              events."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/corporate_card_6_icon.png"}
            heading="VIP Services"
            text="Premium travel arrangements for executives with concierge support."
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
          Our simple four-step process ensures a smooth corporate travel
          experience.
        </p>
        <div className="process-cards">
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/corporate_process_1_icon.png"}
                alt="corporate process icon "
              />
            </div>
            <h4>Share your travel requirements</h4>
            <p>
              Tell us about your business travel needs, preferences, and
              policies.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/corporate_process_2_icon.png"}
                alt=" corporate process icon "
              />
            </div>
            <h4>Get personalized recommendations</h4>
            <p>
              Receive tailored options that match your business requirements and
              budget.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/corporate_process_3_icon.png"}
                alt=" corporate process icon "
              />
            </div>
            <h4>Book and manage your travel</h4>
            <p>
              Confirm your bookings and access your itinerary through our
              platform.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/corporate_process_4_icon.png"}
                alt=" corporate process icon "
              />
            </div>
            <h4>Enjoy a stress-free business trip!</h4>
            <p>
              Travel with confidence knowing our 24/7 support team is just a
              call away.
            </p>
          </div>
        </div>
      </div>

      <Speakers />

      {/* latest blogs */}
      <LatestBlogs />
    </div>
  );
}

export default CorporateService;
