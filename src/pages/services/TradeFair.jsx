import React from "react";
import "./service.css";
import LatestBlogs from "../../components/LatestBlogs";
import ServiceWeOfferCard from "../../components/ServiceWeOfferCard";
import { IMAGE_BASE_URL } from "../../utility/constraints";
import ScrollToTop from "../../components/ScrollToTop";

function TradeFair() {
  return (
    <div className="service-page">
      <ScrollToTop />
      <div className="service-hero trade-hero">
        <div className="content">
          <img
            src={IMAGE_BASE_URL + "services/travel_sticker.png"}
            alt="Travel Sticker image"
          />
          <h1>Comprehensive Trade Fair Travel Solutions</h1>
          <p>
            Hassle-free travel arrangements, exhibitor support, and itinerary
            planning to maximize your presence at global trade fairs and expos.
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
            image={IMAGE_BASE_URL + "services/trade_card_1_icon.png"}
            heading="Exhibition Booth Design & Setup"
            text="Customized, eye-catching booth designs that enhance brand identity and engagement."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/trade_card_2_icon.png"}
            heading="Logistics & Shipping"
            text="Hassle-free transportation and handling of exhibition materials worldwide."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/trade_card_3_icon.png"}
            heading="Registration & Documentation"
            text="Complete assistance with exhibitor registration, permits, and compliance requirements."
          />
        </div>
        <div className="service-cards section-2">
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/trade_card_4_icon.png"}
            heading="Travel & Accommodation"
            text="Coordinated travel arrangements and premium lodging options for exhibitors and delegates."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/trade_card_5_icon.png"}
            heading="On-Site Support & Management"
            text="Dedicated event managers to handle operations, troubleshooting, and customer engagement."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/trade_card_6_icon.png"}
            heading="Lead Generation & Networking"
            text="Strategic tools and services to connect with potential clients, partners, and industry leaders."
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
          Our efficient four-step process ensures a seamless trade fair
          experience, from planning to execution.
        </p>
        <div className="process-cards">
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/trade_process_1_icon.png"}
                alt="trade process icon "
              />
            </div>
            <h4>Share Your Participation Details</h4>
            <p>
              Tell us about your trade fair, booth requirements, and business
              objectives.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/trade_process_2_icon.png"}
                alt="trade process icon "
              />
            </div>
            <h4>Get a Customized Plan</h4>
            <p>
              Receive tailored solutions, including booth design, logistics, and
              travel arrangements.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/trade_process_3_icon.png"}
                alt="trade process icon "
              />
            </div>
            <h4>Prepare & Execute Smoothly</h4>
            <p>
              We handle registration, setup, and on-site coordination for a
              hassle-free experience.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/trade_process_4_icon.png"}
                alt="trade process icon "
              />
            </div>
            <h4>Make an Impact!</h4>
            <p>
              Focus on networking and business growth while we ensure everything
              runs seamlessly.
            </p>
          </div>
        </div>
      </div>

      {/* latest blogs */}
      <LatestBlogs />
    </div>
  );
}

export default TradeFair;
