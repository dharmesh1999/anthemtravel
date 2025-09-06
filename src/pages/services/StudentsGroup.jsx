import React from "react";
import "./service.css";
import LatestBlogs from "../../components/LatestBlogs";
import ServiceWeOfferCard from "../../components/ServiceWeOfferCard";
import { IMAGE_BASE_URL } from "../../utility/constraints";
import ScrollToTop from "../../components/ScrollToTop";

function StudentsGroup() {
  return (
    <div className="service-page">
      <ScrollToTop />
      <div className="service-hero student-hero">
        <div className="content">
          <img
            src={IMAGE_BASE_URL + "services/global_sticker.png"}
            alt="Global Sticker image"
          />
          <h1>Tailored Travel Solutions for Student Groups</h1>
          <p>
            Organized group travel for educational trips, exchange programs, and
            academic tours with safety, affordability, and expert guidance.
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
            image={IMAGE_BASE_URL + "services/students_card_1_icon.png"}
            heading="Educational Tours"
            text="Customized trips to historical, cultural, and scientific destinations for immersive learning."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/students_card_2_icon.png"}
            heading="University Visits & Exchange Programs"
            text="Organized campus tours and exchange programs to explore global academic opportunities."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/students_card_3_icon.png"}
            heading="Budget-Friendly Travel & Accommodation"
            text="Affordable group bookings with safe and comfortable stay options."
          />
        </div>
        <div className="service-cards section-2">
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/students_card_4_icon.png"}
            heading="Visa & Travel Assistance"
            text="End-to-end support for visa applications, travel documentation, and entry requirements."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/students_card_5_icon.png"}
            heading="Safety & On-Site Support"
            text="24/7 assistance with dedicated coordinators to ensure a secure and smooth experience."
          />
          <ServiceWeOfferCard
            image={IMAGE_BASE_URL + "services/students_card_6_icon.png"}
            heading="Transportation & Logistics"
            text="Well-coordinated transport services, including flights, buses, and local transfers."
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
          Our structured four-step process ensures a safe, educational, and
          hassle-free student group travel
        </p>
        <div className="process-cards">
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/students_process_1_icon.png"}
                alt="student process icon "
              />
            </div>
            <h4>Share Your Travel Requirements</h4>
            <p>
              Tell us about your destination, group size, academic goals, and
              preferences.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/students_process_2_icon.png"}
                alt="student process icon "
              />
            </div>
            <h4>Get a Customized Itinerary</h4>
            <p>
              Receive a well-planned travel schedule, including accommodation,
              transportation, and activities.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/students_process_3_icon.png"}
                alt="student process icon "
              />
            </div>
            <h4>Confirm & Prepare for the Trip</h4>
            <p>
              Secure bookings, complete necessary documentation, and get
              pre-departure assistance.
            </p>
          </div>
          <div className="card">
            <div className="icon">
              <img
                src={IMAGE_BASE_URL + "services/students_process_4_icon.png"}
                alt="student process icon "
              />
            </div>
            <h4>Enjoy a Smooth & Enriching Journey!</h4>
            <p>
              Travel with confidence, knowing our team provides 24/7 support
              throughout the trip.
            </p>
          </div>
        </div>
      </div>

      {/* latest blogs */}
      <LatestBlogs />
    </div>
  );
}

export default StudentsGroup;
