import React from "react";
import { IMAGE_BASE_URL } from "../utility/constraints";
import { Link } from "react-router-dom";
import LogoImg from "../assets/logo.png";

function Footer() {
  return (
    <div className="footer">
      <div className="footer-content">
        <div className="top-content">
          <img className="footer-img" src={LogoImg} alt="footer logo" />
          <p className="sub-content">Crafting seamless travel experiences for corporate, student, and leisure groups. Your journey, our expertise.</p>
          <ul className="social-links">
            <li>
              <Link to="/about-us">About Us</Link>
            </li>
            <li>
              <a href="#">Services</a>
            </li>
            <li>
              <a href="#">FAQ</a>
            </li>
            <li>
              <Link to="/contact-us">Contact Us</Link>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Terms & Conditions</a>
            </li>
          </ul>
      
        </div>
        <hr />
        <div className="bottom_content">
          <p>© 2025 Anthem Travel. All rights reserved.</p>

              <ul className="social-icon">
            <li>
              <a href="https://www.facebook.com/p/Anthem-Travel-Pvt-Ltd-100087980334112/">
                <img
                  src={IMAGE_BASE_URL + "icon/facebook.png"}
                  alt="facebook icon"
                />
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/anthemtravels/">
                <img src={IMAGE_BASE_URL + "icon/insta.png"} alt="insta icon" />
              </a>
            </li>
            <li>
              <a href="https://twitter.com/anthemtravel">
                <img src={IMAGE_BASE_URL + "icon/x.png"} alt="x icon" />
              </a>
            </li>
            <li>
              <a href="https://in.linkedin.com/company/anthemtravel">
                <img
                  src={IMAGE_BASE_URL + "icon/linkdin.png"}
                  alt="linkdin icon"
                />
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/@AnthemTravel">
                <img
                  src={IMAGE_BASE_URL + "icon/youtube.png"}
                  alt="youtube icon"
                />
              </a>
            </li>
          </ul>
          <p className="devloped_by">
            Design and Developed by{" "}
            <a href="https://www.qicapp.com/" target="_blank">
              QicApp
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
