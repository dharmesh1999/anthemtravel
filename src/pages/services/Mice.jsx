import React from "react";
import "./service.css";
import LatestBlogs from "../../components/LatestBlogs";
import ServiceWeOfferCard from "../../components/ServiceWeOfferCard";
import { IMAGE_BASE_URL } from "../../utility/constraints";
import ScrollToTop from "../../components/ScrollToTop";

function Mice() {
  return (
    <div className="service-page">
      <ScrollToTop />
      <div className="service-hero mice-hero">
        <div className="content">
          <img
            src={IMAGE_BASE_URL + "services/effortless_sticker.png"}
            alt="Efferts Sticker image"
          />
          <h1>Expertly Planned MICE Solutions for Business Success</h1>
          <p>
            Seamless organization of Meetings, Incentives, Conferences, and
            Exhibitions with end-to-end event management, venue selection, and
            travel coordination.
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
            image={IMAGE_BASE_URL + "services/mice_card_1_icon.png"}
            heading={"Meeting Planning"}
            text="Expert coordination of corporate meetings with venue selection,
              logistics, and on-site support."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/mice_card_2_icon.png"}
            heading={"Incentive Travel"}
            text="Customized reward travel programs to motivate and engage employees
              or clients."
          />

          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/mice_card_3_icon.png"}
            heading={"Conference Management"}
            text="End-to-end planning for industry conferences, including speaker
              coordination and digital integrations"
          />
        </div>
        <div className="service-cards section-2">
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/mice_card_4_icon.png"}
            heading="Exhibition Services"
            text="Strategic planning and setup for trade shows and expos to maximize
              brand presence."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/mice_card_5_icon.png"}
            heading="Venue & Logistics"
            text="Curated venue selection and efficient transportation solutions for
              smooth event execution."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/mice_card_6_icon.png"}
            heading="On-Site Support"
            text="Dedicated event managers ensuring flawless execution with
              real-time problem-solving."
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
                src={IMAGE_BASE_URL + "services/mice_process_1_icon.png"}
                alt="mice process icon "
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
                src={IMAGE_BASE_URL + "services/mice_process_2_icon.png"}
                alt="mice process icon "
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
                src={IMAGE_BASE_URL + "services/mice_process_3_icon.png"}
                alt="mice process icon "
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
                src={IMAGE_BASE_URL + "services/mice_process_4_icon.png"}
                alt="mice process icon "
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

      {/* latest blogs */}
      <LatestBlogs />
    </div>
  );
}

export default Mice;
