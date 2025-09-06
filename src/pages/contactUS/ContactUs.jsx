import React, { useState } from "react";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { GrMapLocation } from "react-icons/gr";
import { TbPhoneCall } from "react-icons/tb";

import "./contact.css";
import LatestBlogs from "../../components/LatestBlogs";
import { IMAGE_BASE_URL } from "../../utility/constraints";
import ScrollToTop from "../../components/ScrollToTop";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.match(/^\+91\s?\d{10}$/))
      newErrors.phone = "Phone must be valid (e.g., +91 7812345678)";
    if (!formData.email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/))
      newErrors.email = "Valid email required";
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Message submitted successfully!");
      // Submit to server here
    }
  };
  return (
    <div className="contact-us-page">
      <ScrollToTop />
      <div className="hero-section">
        <h1>Contact Us</h1>
      </div>
      {/* reach to us section */}
      <div className="reach-to-us-section">
        <div className="left">
          <img
            src={IMAGE_BASE_URL + "contact/reach_sticker.png"}
            alt="reach us image"
          />
          <h2>
            Have any question? <br />
            Contact us!
          </h2>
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
        <div className="contact-form-container">
          <h3>Drop us a Line</h3>
          <p>Drop us an email and we'll get back to you within 24 hrs...</p>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Your name</label>
                <div className="input-with-icon">
                  <FaRegUser />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ramesh Shimpi"
                  />
                </div>
                {errors.name && <small>{errors.name}</small>}
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-with-icon">
                  <FiPhone />
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 78 7402 8510"
                  />
                </div>
                {errors.phone && <small>{errors.phone}</small>}
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <div className="input-with-icon">
                <MdOutlineEmail />
                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="ramesh.s@gmail.com"
                />
              </div>
              {errors.email && <small>{errors.email}</small>}
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                placeholder="Leave your message"
                value={formData.message}
                onChange={handleChange}
              />
              {errors.message && <small>{errors.message}</small>}
            </div>

            <button type="submit" className="submit-btn">
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* map */}
      <div className="map-section">
        <iframe
          title="Google Map - 1409, SVH 83 Metro Street"
          src="https://www.google.com/maps?q=1409+SVH+83+Metro+Street+Dwarka+Expressway+Gurgaon+122004+Haryana&output=embed"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      {/* contact section */}
      <div className="contact-section">
        <div className="card">
          <div className="content">
            <TbPhoneCall />
            <h4>Contact Us</h4>
            <a href="tel:+91 9769601343">+91 9769601343</a>
            <p className="border"></p>
          </div>
        </div>
        <div className="card">
          <div className="content">
            <MdOutlineEmail />
            <h4>Email Us</h4>
            <a href="mailto:info@anthemtravels.com">info@anthemtravels.com</a>
            <p className="border"></p>
          </div>
        </div>
        <div className="card">
          <div className="content">
            <GrMapLocation />
            <h4>Location</h4>
            <a
              href="https://www.google.com/maps/place/SVH+83+Metro+Street/@28.4035978,76.9733493,16.94z/data=!4m6!3m5!1s0x390d3d760cf2d077:0x741b49f09bb5fd3f!8m2!3d28.4035949!4d76.9733813!16s%2Fg%2F11f3bnwv_w?entry=ttu&g_ep=EgoyMDI1MDQwNy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
            >
              1409, SVH 83 Metro Street, Dwarka Expressway, Gurgaon- 122004
              (Haryana)
            </a>
            <p className="border"></p>
          </div>
        </div>
      </div>

      {/* latest blogs */}
      <LatestBlogs />
    </div>
  );
}

export default ContactUs;
