import React from "react";
import "./studentsGroupTravel.css";
import LatestBlogs from "../../../components/LatestBlogs";
import Speakers from "../../../components/Speakers";
import ScrollToTop from "../../../components/ScrollToTop";
import { studentsGroupTravelData } from "./data";

// Import Figma generated assets




import imgImage3 from "../../../assets/aaa5c2b51bd68224c4b5b0ca65158df9687a9322.png";
import imgImage4 from "../../../assets/e0e077911c8c9bde2f0d2adbc38b435fad589134.png";
import imgImage5 from "../../../assets/39dcfd095d5382db885c600e5d3e6e2adce9577a.png";
import imgImage6 from "../../../assets/97b6210e048768d475968e32b97759b43903de44.png";
import imgRectangle14346 from "../../../assets/f5fdb5bf0ee6cf8a3b268ea3919d4ddb14c333ca.png";
import imgMdiLightAccount from "../../../assets/10bdd23120b8e7e93e148dd721838ce4d78813f6.svg";
import imgMdiLightEmail from "../../../assets/a949005cb31a166b1be647cf317c85183971a455.svg";
import imgMdiLightPhone from "../../../assets/04b9eace210e7729db0f401a7031943bc0c5b2b1.svg";
import imgMdiCollegeOutline from "../../../assets/fdb2a061becc9fe40cf1087e60601c40ecfc1655.svg";

const StudentsGroupTravel = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted");
  };

  return (
    <div className="students-group-travel-container">
      <ScrollToTop />
      
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-background">
          <img src={imgImage6} alt="Students Group Travel" className="hero-image" />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span>Learn Together</span>
          </div>
          <h1>Curated Educational Trips for Student Groups</h1>
          <p>From local field excursions to international study tours, we design safe, engaging, and purpose-driven travel experiences.</p>
          <button className="cta-button">Book a Consultation</button>
        </div>
      </section>

      {/* What We Handle Section */}
      <section className="what-we-handle">
        <div className="section-content">
          <div className="text-content">
            <div className="section-badge">
              <span>Student Travel</span>
            </div>
            <h2>Purposeful Journeys. Lifelong Impact.</h2>
            <p>We partner with schools, colleges, and academic institutions to deliver safe, engaging, and educational travel programs—designed to inspire, connect, and empower students beyond the classroom.</p>
            <h3>What we handle:</h3>
            <ul className="features-list">
              <li>Curriculum-based domestic & international tours</li>
              <li>Travel, stay, and meals coordination</li>
              <li>Educational and cultural experiences</li>
              <li>Pre-trip support & safety protocols</li>
            </ul>
          </div>
          <div className="image-content">
            <div className="main-image">
              <img src={imgImage4} alt="Student Group Travel" />
            </div>
            <div className="secondary-image">
              <img src={imgImage5} alt="Educational Trip" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="section-content">
          <div className="text-content">
            <div className="section-badge">
              <span>Trusted Partner</span>
            </div>
            <h2>Why Choose Anthem for Students Travel?</h2>
            
            <div className="feature-grid">
              {studentsGroupTravelData.whyChooseUs.map((feature, index) => (
                <div key={index} className="feature-item">
                  <div className="feature-icon">
                    <img src={feature.icon} alt={feature.title} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="image-content">
            <div className="main-image">
              <img src={imgImage3} alt="Educational Destinations" />
            </div>
          </div>
        </div>
      </section>

      {/* What You Will Get Section */}
      <section className="what-you-will-get">
        <div className="section-content">
          <div className="left-content">
            {studentsGroupTravelData.whatYouGet.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <img src={feature.icon} alt={feature.title} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
          <div className="center-content">
            <div className="section-badge">
              <span>Student Focus</span>
            </div>
            <h2>Personalized Planning. Student-First Approach.</h2>
            <p>Every student group is different—and so is our approach. From customized itineraries to real-time updates and end-to-end coordination, we ensure a safe, enriching, and well-managed travel experience for students, parents, and educators alike.</p>
            <div className="background-image">
              <img src={imgImage4} alt="Student Group Activities" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="section-header">
          <div className="section-badge">
            <span>Process</span>
          </div>
          <h2>How It Works</h2>
          <p>Our four-step process ensures a secure, educational, and well-organized travel experience for student groups.</p>
        </div>
        
        <div className="process-grid">
          {studentsGroupTravelData.processSteps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">
                <img src={step.icon} alt={step.title} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-image">
            <img src={imgRectangle14346} alt="Student Group Planning" />
          </div>
          <div className="cta-form">
            <h2>Plan Your Student Group Trip</h2>
            <p>Share your details, and our travel experts will create a customized itinerary for your student group—covering travel, accommodation, activities, and more.</p>
            
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your name</label>
                <div className="input-wrapper">
                  <img src={imgMdiLightAccount} alt="Account icon" className="input-icon" />
                  <input type="text" placeholder="Ramesh Shimpi" required />
                </div>
              </div>
              
              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-wrapper">
                  <img src={imgMdiLightPhone} alt="Phone icon" className="input-icon" />
                  <input type="tel" placeholder="+91 78 7402 8510" required />
                </div>
              </div>
              
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrapper">
                  <img src={imgMdiLightEmail} alt="Email icon" className="input-icon" />
                  <input type="email" placeholder="ramesh.s@gmail.com" required />
                </div>
              </div>

              <div className="form-group">
                <label>Institution / School Name</label>
                <div className="input-wrapper">
                  <img src={imgMdiCollegeOutline} alt="College icon" className="input-icon" />
                  <input type="text" placeholder="Delhi Public School" required />
                </div>
              </div>
              
              <button type="submit" className="submit-button">
                Plan Now
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <Speakers />

      {/* Case Studies Section */}
      <LatestBlogs />

    </div>
  );
};

export default StudentsGroupTravel;
