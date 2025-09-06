import React from "react";
import "./corporateMiscServices.css";

const CorporateMiscServices = () => {
  return (
    <div className="corporate-misc-services-container">
      
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span>Effortless Journey</span>
          </div>
          <h1>Corporate Group Travel, Made Effortless</h1>
          <p>Seamless travel experiences tailored for corporate teams. From transportation to hotels, food to fun—we handle it all.</p>
          <button className="cta-button">Book a Consultation</button>
        </div>
      </section>

      {/* What We Handle Section */}
      <section className="what-we-handle">
        <div className="section-content">
          <div className="text-content">
            <div className="section-badge">
              <span>Strategic Travel</span>
            </div>
            <h2>Smart Planning. Zero Stress.</h2>
            <p>We collaborate with People Ops, HR, and Event Teams to deliver seamless, end-to-end corporate travel—crafted with purpose, not just convenience.</p>
            <p>Curated travel for team offsites, AGMs, and dealer meets</p>
            <p>Multi-city logistics for product launches or investor summits</p>
            <p>Exclusive charters, block bookings, and premium stays</p>
            <p>On-ground coordination from check-in to check-out</p>
            <h3>What we handle:</h3>
          </div>
          <div className="image-content">
            <div className="main-image">
              <img src="/corporate-travel-1.jpg" alt="Corporate Travel" />
            </div>
            <div className="secondary-image">
              <img src="/corporate-travel-2.jpg" alt="Corporate Travel" />
            </div>
          </div>
        </div>
      </section>

      {/* What You Will Get Section */}
      <section className="what-you-will-get">
        <div className="section-content">
          <div className="left-content">
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3>Dedicated account managers</h3>
              <p>Post-travel insights & reporting for compliance and audit trails</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3>Real-time updates and concierge support</h3>
              <p>Cost-optimized planning without quality trade-offs</p>
            </div>
          </div>
          <div className="center-content">
            <h2>Tailored Execution. Built Around You.</h2>
            <p>Your priorities, our playbook. From personalized itineraries to handling last-minute changes — we operate as an extension of your internal team.</p>
            <div className="background-image">
              <img src="/corporate-travel-3.jpg" alt="Corporate Travel" />
            </div>
            <div className="center-badge">
              <span>Custom Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="section-content">
          <div className="text-content">
            <div className="section-badge">
              <span>Seamless Journeys</span>
            </div>
            <h2>Why Choose Anthem for Corporate Travel?</h2>
            
            <div className="feature-grid">
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <h3>End-to-End Logistics</h3>
                <p>We manage everything from travel to stay, so you don't have to.</p>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <h3>Custom Activities</h3>
                <p>Choose from team-building, adventure, or leisure experiences.</p>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <h3>Curated Destinations</h3>
                <p>Handpicked locations and accommodations tailored for corporate needs.</p>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <h3>24x7 Support</h3>
                <p>Round-the-clock assistance to ensure smooth execution throughout the trip.</p>
              </div>
            </div>
          </div>
          <div className="image-content">
            <div className="main-image">
              <img src="/corporate-travel-4.jpg" alt="Corporate Travel" />
            </div>
            <div className="overlay-image">
              <img src="/corporate-travel-5.jpg" alt="Corporate Travel" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="section-header">
          <h2>How It Works</h2>
          <div className="section-badge">
            <span>Process</span>
          </div>
          <p>Our simple four-step process ensures a smooth corporate travel experience.</p>
        </div>
        
        <div className="process-grid">
          <div className="process-step">
            <div className="step-number">01</div>
            <div className="step-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <h3>Plan Your Escape</h3>
            <p>Share your team size, travel goals, and preferences — we'll build around it.</p>
          </div>
          
          <div className="process-step">
            <div className="step-number">02</div>
            <div className="step-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <h3>We Organize Everything</h3>
            <p>From travel and premium stays to meals and curated activities — all tailored to your team.</p>
          </div>
          
          <div className="process-step">
            <div className="step-number">03</div>
            <div className="step-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <h3>Relax & Enjoy</h3>
            <p>We manage every detail. Your team simply arrives, engages, and enjoys the experience.</p>
          </div>
          
          <div className="process-step">
            <div className="step-number">04</div>
            <div className="step-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <h3>Reflect & Improve</h3>
            <p>Post-trip reporting, feedback collection, and insights to make the next one even better.</p>
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="video-testimonials">
        <div className="section-header">
          <div className="section-badge">
            <span>Testimonials</span>
          </div>
          <h2>Video Testimonials</h2>
          <p>Experience powerful insights from industry leaders with inspiring keynotes and expert speakers. Elevate your knowledge with thought-provoking discussions and innovative ideas.</p>
        </div>
        
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-image">
              <img src="/testimonial-1.jpg" alt="Priya Kapoor" />
              <div className="play-button">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <div className="testimonial-info">
              <h4>Priya Kapoor</h4>
              <p>Entrepreneur</p>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-image">
              <img src="/testimonial-2.jpg" alt="Emily Carter" />
              <div className="play-button">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <div className="testimonial-info">
              <h4>Emily Carter</h4>
              <p>AI Expert</p>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-image">
              <img src="/testimonial-3.jpg" alt="Karl Lee" />
              <div className="play-button">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <div className="testimonial-info">
              <h4>Karl Lee</h4>
              <p>Startup Mentor</p>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-image">
              <img src="/testimonial-4.jpg" alt="David Chen" />
              <div className="play-button">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <div className="testimonial-info">
              <h4>David Chen</h4>
              <p>Marketing Guru</p>
            </div>
          </div>
          
          <div className="testimonial-card large">
            <div className="testimonial-image">
              <img src="/testimonial-5.jpg" alt="Rohan Malhotra" />
              <div className="play-button large">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <div className="testimonial-info">
              <h4>Rohan Malhotra</h4>
              <p>Business Strategy Visionary</p>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-image">
              <img src="/testimonial-6.jpg" alt="Ananya Mehta" />
              <div className="play-button">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <div className="testimonial-info">
              <h4>Ananya Mehta</h4>
              <p>Branding Expert</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="case-studies">
        <div className="section-header">
          <div className="section-badge">
            <span>Case Studies</span>
          </div>
          <h2>Recent Group Trips</h2>
        </div>
        
        <div className="case-studies-grid">
          <div className="case-study-card">
            <div className="case-image">
              <img src="/case-study-1.jpg" alt="Business Exposure Tour" />
            </div>
            <div className="case-content">
              <h3>Business Exposure Tour – Singapore</h3>
              <div className="case-meta">
                <div className="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 2V6M16 2V6M3 10H21M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <span>5 Days</span>
                </div>
                <div className="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M23 21V19C23 17.9391 22.5786 16.9217 21.8284 16.1716C21.0783 15.4214 20.0609 15 19 15H13C13.9391 15 14.9217 15.4214 15.6716 16.1716C16.4214 16.9217 16.9 17.9391 16.9 19V21M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7ZM21 7C21 9.20914 19.2091 11 17 11C14.7909 11 13 9.20914 13 7C13 4.79086 14.7909 3 17 3C19.2091 3 21 4.79086 21 7Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <span>22 Employees</span>
                </div>
              </div>
              <div className="case-footer">
                <div className="author">
                  <div className="author-avatar"></div>
                  <span>By QicApp</span>
                </div>
                <button className="read-more">Read More</button>
              </div>
            </div>
          </div>
          
          <div className="case-study-card">
            <div className="case-image">
              <img src="/case-study-2.jpg" alt="Educational Tour" />
            </div>
            <div className="case-content">
              <h3>Educational & Cultural Tour – Rajasthan, India</h3>
              <div className="case-meta">
                <div className="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 2V6M16 2V6M3 10H21M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <span>6 Days</span>
                </div>
                <div className="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M23 21V19C23 17.9391 22.5786 16.9217 21.8284 16.1716C21.0783 15.4214 20.0609 15 19 15H13C13.9391 15 14.9217 15.4214 15.6716 16.1716C16.4214 16.9217 16.9 17.9391 16.9 19V21M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7ZM21 7C21 9.20914 19.2091 11 17 11C14.7909 11 13 9.20914 13 7C13 4.79086 14.7909 3 17 3C19.2091 3 21 4.79086 21 7Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <span>30 Students</span>
                </div>
              </div>
              <div className="case-footer">
                <div className="author">
                  <div className="author-avatar"></div>
                  <span>By QicApp</span>
                </div>
                <button className="read-more">Read More</button>
              </div>
            </div>
          </div>
          
          <div className="case-study-card">
            <div className="case-image">
              <img src="/case-study-3.jpg" alt="Corporate Event" />
            </div>
            <div className="case-content">
              <h3>Corporate & MICE Event – Dubai</h3>
              <div className="case-meta">
                <div className="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 2V6M16 2V6M3 10H21M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <span>4 Days</span>
                </div>
                <div className="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M23 21V19C23 17.9391 22.5786 16.9217 21.8284 16.1716C21.0783 15.4214 20.0609 15 19 15H13C13.9391 15 14.9217 15.4214 15.6716 16.1716C16.4214 16.9217 16.9 17.9391 16.9 19V21M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7ZM21 7C21 9.20914 19.2091 11 17 11C14.7909 11 13 9.20914 13 7C13 4.79086 14.7909 3 17 3C19.2091 3 21 4.79086 21 7Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <span>50 Delegates</span>
                </div>
              </div>
              <div className="case-footer">
                <div className="author">
                  <div className="author-avatar"></div>
                  <span>By QicApp</span>
                </div>
                <button className="read-more">Read More</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-form">
            <h2>Plan Your Corporate Trip</h2>
            <p>Share your details and our team will get in touch to craft a tailored solution for your business needs.</p>
            
            <form className="contact-form">
              <div className="form-group">
                <label>Your name</label>
                <div className="input-wrapper">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 6.92172 15.4214 6.17157 16.1716C5.42143 16.9217 5 17.9391 5 19V21M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <input type="text" placeholder="Ramesh Shimpi" />
                </div>
              </div>
              
              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-wrapper">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7294C21.7209 20.9846 21.5573 21.2136 21.3522 21.4019C21.1471 21.5902 20.9053 21.7335 20.6406 21.8227C20.3759 21.9119 20.0942 21.9454 19.81 21.9209C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3146 6.72533 15.2661 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.19C2.09544 3.90582 2.12892 3.6241 2.21813 3.3594C2.30735 3.0947 2.45066 2.85291 2.63894 2.64778C2.82722 2.44265 3.05625 2.27906 3.31147 2.16747C3.56669 2.05588 3.8424 1.99888 4.11999 2H7.11999C7.59522 1.99522 8.06552 2.16709 8.43376 2.48353C8.802 2.79997 9.04201 3.23945 9.11999 3.71C9.23662 4.68007 9.47144 5.62273 9.81999 6.52C9.94454 6.88792 9.97351 7.28069 9.90491 7.66063C9.83631 8.04056 9.67277 8.39471 9.42999 8.69L8.20999 9.91C9.36113 12.3015 11.2185 14.1589 13.61 15.31L14.83 14.09C15.1253 13.8472 15.4794 13.6837 15.8594 13.6151C16.2393 13.5465 16.6321 13.5755 17 13.7C17.8973 14.0486 18.8399 14.2834 19.81 14.4C20.2805 14.4779 20.7200 14.7179 21.0364 15.0862C21.3528 15.4544 21.5247 15.9247 21.52 16.4L22 16.92Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <input type="tel" placeholder="+91 78 7402 8510" />
                </div>
              </div>
              
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrapper">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <input type="email" placeholder="ramesh.s@gmail.com" />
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
          <div className="cta-image">
            <img src="/corporate-travel-6.jpg" alt="Corporate Travel" />
          </div>
        </div>
      </section>

      {/* WhatsApp Float */}
      <div className="whatsapp-float">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 21L6 18H20C21.1046 18 22 17.1046 22 16V4C22 2.89543 21.1046 2 20 2H4C2.89543 2 2 2.89543 2 4V21Z" fill="#25D366"/>
          <path d="M12 6C8.68629 6 6 8.68629 6 12C6 13.1774 6.35179 14.3118 7.0007 15.2338L6 18L8.76625 17.0007C9.68815 17.6482 10.8226 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6Z" fill="white"/>
        </svg>
      </div>

    </div>
  );
};

export default CorporateMiscServices;
