import React from "react";
import "./service.css";
import LatestBlogs from "../../components/LatestBlogs";
import ServiceWeOfferCard from "../../components/ServiceWeOfferCard";
import { IMAGE_BASE_URL } from "../../utility/constraints";
import ScrollToTop from "../../components/ScrollToTop";

function Visa() {
  return (
    <div className="service-page">
      <ScrollToTop />
      <div className="service-hero visa-hero">
        <div className="content">
          <img
            src={IMAGE_BASE_URL + "services/visa_sticker.png"}
            alt="Visa Sticker image"
          />
          <h1>Quick & Reliable Visa Processing for Every Destination</h1>
          <p>
            Expert visa consultation, fast processing, and document support for
            business, student, and leisure travel.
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
            image={IMAGE_BASE_URL + "services/visa_card_1_icon.png"}
            heading="Tourist Visa Assistance"
            text="Quick and hassle-free visa processing for global holiday destinations."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/visa_card_2_icon.png"}
            heading="Business Visa Services"
            text="Fast-tracked applications for corporate travelers with expert guidance."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/visa_card_3_icon.png"}
            heading="Student Visa Support"
            text="End-to-end assistance for study visas, including documentation and interview preparation."
          />
        </div>
        <div className="service-cards section-2">
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/visa_card_4_icon.png"}
            heading="Work & Employment Visa"
            text="Guidance on work permits and visa applications for professionals relocating abroad."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/visa_card_5_icon.png"}
            heading="Visa Extensions & Renewals"
            text="Assistance with extending or renewing visas to avoid travel disruptions."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/visa_card_6_icon.png"}
            heading="Immigration & PR Consultation"
            text="Expert support for residency and permanent settlement applications."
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
          Our straightforward four-step process ensures a hassle-free visa
          application experience.
        </p>
        <div className="process-cards">
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/visa_process_1_icon.png"}
                alt="visa process icon "
              />
            </div>
            <h4>Share Your Visa Requirements</h4>
            <p>
              Provide details about your destination, purpose of travel, and
              necessary documents.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/visa_process_2_icon.png"}
                alt="visa process icon "
              />
            </div>
            <h4>Get Expert Guidance</h4>
            <p>
              Receive step-by-step assistance, including document verification
              and application support.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/visa_process_3_icon.png"}
                alt="visa process icon "
              />
            </div>
            <h4>Submit & Track Your Application</h4>
            <p>
              We handle the submission process while you track real-time
              updates.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/visa_process_4_icon.png"}
                alt="visa process icon "
              />
            </div>
            <h4>Receive Your Visa & Travel Stress-Free!</h4>
            <p>
              Get your approved visa on time and embark on your journey with
              confidence.
            </p>
          </div>
        </div>
      </div>

      {/* latest blogs */}
      <LatestBlogs />
    </div>
  );
}

export default Visa;
