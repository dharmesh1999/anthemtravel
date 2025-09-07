import React from "react";
import "./about.css";
import Speakers from "../../components/Speakers";
import LatestBlogs from "../../components/LatestBlogs";
import { IMAGE_BASE_URL } from "../../utility/constraints";
import ScrollToTop from "../../components/ScrollToTop";

function About() {
  return (
    <div className="about-page">
      <ScrollToTop />
      <div className="about-hero-hero">
        {/* overlay */}
        <div className="overlay">
          <div className="overlay-content">
            <img
              src={IMAGE_BASE_URL + "images/about_us.png"}
              alt="about us image"
            />
            <h2>Your Trusted Partner in Trade Fair Travel</h2>
            <p>
              We handle the logistics so you can focus on what truly
              matters—growing your business.
            </p>
          </div>
        </div>
      </div>

      {/* who we are section */}
      <div className="who-we-are-section">
        <div className="left">
          <img
            src={
              IMAGE_BASE_URL + "compressed/about_page_who_we_are_img_11zon.png"
            }
            alt="who we are section image"
          />
          At Anthem Travel, we specialize in ma
        </div>
        <div className="right">
          <img
            src={IMAGE_BASE_URL + "about/who_we_are_sticker.png"}
            alt="who we are sticker image"
          />
          <h3>
            <span className="text-blue">Simplifying</span> Trade Fair <br />{" "}
            Travel for
            <span className="text-blue"> Professionals</span>
          </h3>
          <p>
            At Anthem Travel, we specialize in making trade fair travel
            seamless, efficient, and stress-free for business professionals. Our
            mission is to help professionals, entrepreneurs, and business teams
            connect with global trade fairs without worrying about logistics.{" "}
            <br />
            From travel arrangements to premium accommodations, we handle
            everything so you can focus on what truly matters—growing your
            business.
          </p>
        </div>
      </div>

      {/* our services */}
      <div className="our-services">
        <div className="container">
          <div className="left">
            <img
              src={IMAGE_BASE_URL + "about/services_sticker.png"}
              alt="our services image"
            />
            <h3>What We Do</h3>
            <p>
              We streamline trade fair travel with tailored solutions, managing
              flights, accommodations, visas, and on-ground support for a
              seamless business experience.
            </p>
          </div>
          <div className="right">
            <div className="col-1">
              <div className="card">
                <img
                  width="50"
                  height="50"
                  src="https://img.icons8.com/ios/50/globe--v1.png"
                  alt="globe--v1"
                />
                <h4>Global Network</h4>
                <p>
                  Serving top trade fairs across multiple industries worldwide
                </p>
              </div>
              <div className="card">
                <img
                  src={IMAGE_BASE_URL + "about/end_to_end_icon.png"}
                  alt="internet icon"
                />
                <h4>End-to-End Assistance</h4>
                <p>
                  Flights, hotels, transfers, and visa support in one package
                </p>
              </div>
            </div>
            <div className="col-2">
              <div className="card">
                <img
                  src={IMAGE_BASE_URL + "about/tailored_icon.png"}
                  alt="internet icon"
                />
                <h4>Tailored Solutions</h4>
                <p>
                  Custom packages designed specifically for your business needs
                </p>
              </div>
              <div className="card">
                <img
                  src={IMAGE_BASE_URL + "about/support_icon.png"}
                  alt="internet icon"
                />
                <h4>24/7 Support</h4>
                <p>Reliable assistance before, during, and after your trip</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* our permission */}
      <div className="our-promise-section">
        <div className="left">
          <img
            src={IMAGE_BASE_URL + "about/promise_sticker.png"}
            alt="promise sticker image"
          />
          <h3>Our Commitment</h3>
          <p>
            We are dedicated to providing an exceptional travel experience by
            prioritizing reliability, innovation, and customer satisfaction. Our
            goal is to take the hassle out of trade fair travel, allowing you to
            focus on networking and business growth.
          </p>
          <p className="reliability-text">
            <span className="border"></span>
            <span className="text">Reliability. Innovation. Satisfaction.</span>
          </p>
        </div>
        <div className="right">
          <img
            src={IMAGE_BASE_URL + "compressed/our_permission_img.png"}
            alt="Our permission image"
          />
        </div>
      </div>

      {/* our team */}
      <div className="team-member-section">
        <div className="container">
          <img
            className="sticker"
            src={IMAGE_BASE_URL + "about/our_experts_sticker.png"}
            alt="Our experts image"
          />
          <h2>Meet Our Team</h2>
          <div className="team-images">
            <div className="team">
              <img
                className="team-image down"
                src={IMAGE_BASE_URL + "compressed/team-m-1.png"}
                alt="team member image 1"
              />
              <div className="overlay">
                <div>
                  <p className="role">Founder & CEO</p>
                  <p className="name">Michael Chen - </p>
                </div>
              </div>
            </div>
            <div className="team">
              <img
                className="team-image"
                src={IMAGE_BASE_URL + "compressed/team-m-2.png"}
                alt="team member image 1"
              />
              <div className="overlay">
                <div>
                  <p className="role">Travel Operations</p>
                  <p className="name">Sarah Johnson - Head of </p>
                </div>
              </div>
            </div>
            <div className="team">
              <img
                className="team-image"
                src={IMAGE_BASE_URL + "compressed/team-m-3.png"}
                alt="team member image 1"
              />
              <div className="overlay">
                <div>
                  <p className="role">Travel Operations</p>
                  <p className="name">Sarah Johnson - Head of </p>
                </div>
              </div>
            </div>
            <div className="team">
              <img
                className="team-image"
                src={IMAGE_BASE_URL + "compressed/team-m-4.png"}
                alt="team member image 1"
              />
              <div className="overlay">
                <div>
                  <p className="role">Client Relations Specialist</p>
                  <p className="name">David Kim - Client</p>
                </div>
              </div>
            </div>
            <div className="team">
              <img
                className="team-image"
                src={IMAGE_BASE_URL + "compressed/team-m-5.png"}
                alt="team member image 1"
              />
              <div className="overlay">
                <div>
                  <p className="role">Development Manager</p>
                  <p className="name">James Carter - Business</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* our impact section */}
      <div className="our-impact-section">
        <div className="left">
          <img
            src={IMAGE_BASE_URL + "about/our_impact_sticker.png"}
            alt="impact sticker image"
          />
          <h2>
            Our Success in <br />
            Numbers
          </h2>
        </div>
        <div className="impact-cards">
          <div className="card">
            <h4>50+</h4>
            <p>Trade Fairs Covered Annually</p>
          </div>
          <div className="card">
            <h4>10,000+</h4>
            <p>Business Travelers Assisted</p>
          </div>
          <div className="card">
            <h4>20+</h4>
            <p>Countries Served Worldwide</p>
          </div>
        </div>
      </div>

      {/* speaker section */}
      <Speakers />
      {/* latest blogs */}
      <LatestBlogs />
    </div>
  );
}

export default About;
