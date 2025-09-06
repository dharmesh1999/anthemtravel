import React, { useState, useEffect } from "react";
import { IMAGE_BASE_URL, whyChooseUsData } from "../utility/constraints";
import GoogleReviews from "../components/GoogleReview";
import slide1 from "../assets/slider-1.jpg";
import slide2 from "../assets/slider-2.jpg";
import slide3 from "../assets/slider-3.jpg";
import slide1title from "../assets/slide-1title.png";
import slide2title from "../assets/slide-2title.png";
import slide3title from "../assets/slide-3title.png";
import Testimonials from "../components/Testimonials";
import OurClient from "../components/OurClient";
import LatestBlogs from "../components/LatestBlogs";
import Speakers from "../components/Speakers";
import HeroFindTrade from "../components/HeroFindTrade";
import ScrollToTop from "../components/ScrollToTop";
import YouTubeCarousel from "../components/YouTubeCarousel";

function Home() {
  const sliderImages = [slide1, slide2, slide3];
  const [currentSlide, setCurrentSlide] = useState(0);

  const overlayImages = [
    slide1title,
    slide2title,
    slide3title,
  ];

  // Titles to show in the hero overlay for each slide. If you want different
  // text per slide, update these entries in the same order as `sliderImages`.
  const overlayTitles = [
    "Trade Fair Travel Made Easy",
    "Professional Travel for Corporate & Events",
    "Adventure Awaits—Student Trips, Holidays & Visas",
  ];

  // Descriptions for each slide. Keep the same order as `sliderImages`.
  const overlayDescriptions = [
    (
      <>
        Flights, hotels, transfers, and logistics— 
        seamlessly managed so you can focus on business.
      </>
    ),
    (
      <>
        Effortless bookings, tailored services for your organization.
      </>
    ),
    (
      <>
        Group packages, visa assistance, and hassle-free holidays.
      </>
    ),
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(id);
  }, [sliderImages.length]);

  return (
    <div>
      <ScrollToTop />
      <section className="hero-section">
          {sliderImages.map((img, i) => (
        <div key={`slide_${i}`}
              className={`hero-bg bg-slide ${i === currentSlide ? "active" : ""}`}
              style={{ backgroundImage: `url(${img})` }} >
        </div>
        ))}
        <div className="container">
          {/* Hero Content */}
          <div className="hero-overlay">
            {overlayImages[currentSlide] && (
              <img
                src={overlayImages[currentSlide]}
                alt={`Overlay ${currentSlide + 1}`}
                className="minheight" />
            )}
            <h2>{overlayTitles[currentSlide] || overlayTitles[0]}</h2>
            <p className="text-lg mb-6 animate-fadeIn delay-100">
              {overlayDescriptions[currentSlide] || overlayDescriptions[0]}
            </p>
            <button className="btn btn-primary">Get A Free Quote</button>
          </div>
          <HeroFindTrade />
        </div>
      </section>
      {/* about section */}
      <section className="about-section">
        <div className="about_image">
          <img
            src={IMAGE_BASE_URL + "compressed/about_section.png"}
            alt="About Section Image"
          />
        </div>
        <div className="about_content">
          <img
            src={IMAGE_BASE_URL + "images/about_us.png"}
            alt="About Us sticker image"
          />
          <h3>
            <span>Effortless</span> Travel <br /> for Global{" "}
            <span>Trade Fairs</span>
          </h3>
          <p>
            We make trade fair travel seamless. From flights and hotels to event
            registration and local transport, we handle every detail so you can
            focus on business. Our expert team ensures a hassle-free experience
            with personalized planning and 24/7 support.Whether you're heading
            to CES, Hannover Messe, or Canton Fair, we provide end-to-end travel
            solutions tailored to your needs. Let us take care of the logistics
            while you maximize opportunities and grow your network.
          </p>

          <div className="key_points grid grid-3">
            <div className="point">
              <h4>24/7</h4>
              <p>Travel Support</p>
            </div>
            <div className="point">
              <h4>98%</h4>
              <p>Client Satisfaction</p>
            </div>
            <div className="point">
              <h4>1k +</h4>
              <p>trip Managed</p>
            </div>
          </div>
        </div>
      </section>
      <OurClient />

      {/* Top Destinations */}
      <div className="top-destinations-section">
        <div className="destinations-content">
          <img
            src={IMAGE_BASE_URL + "images/top_destinations.png"}
            alt="Top Destinations Image"
          />
          <h3>Top Trade Fair Destinations</h3>
          <p>
            Explore the world’s top business destinations with expert travel
            insights tailored for professional travelers.
          </p>
        </div>
        {/* destinations card */}
        <div className="destinations-cards">
          <div className="cards">
            <div className="card">
              <div className="image-content">
                <img
                  src={IMAGE_BASE_URL + "images/destinations_1.png"}
                  alt=""
                />
                <p>Las Vegas</p>
              </div>
              <p>
                The world’s largest tech trade show, featuring groundbreaking
                innovations in AI, smart devices, and more.
              </p>
              <button className="btn btn-primary">Explore</button>
            </div>
            <div className="card">
              <div className="image-content">
                <img
                  src={IMAGE_BASE_URL + "images/destinations_2.png"}
                  alt=""
                />
                <p>Hannover</p>
              </div>
              <p>
                A premier industrial technology fair showcasing advancements in
                automation, robotics, and digital manufacturing.
              </p>
              <button className="btn btn-primary">Explore</button>
            </div>
            <div className="card">
              <div className="image-content">
                <img
                  src={IMAGE_BASE_URL + "images/destinations_3.png"}
                  alt=""
                />
                <p>Guangzhou</p>
              </div>
              <p>
                China’s largest trade expo, covering a vast range of industries
                from electronics to consumer goods.
              </p>
              <button className="btn btn-primary">Explore</button>
            </div>
            <div className="card">
              <div className="image-content">
                <img
                  src={IMAGE_BASE_URL + "images/destinations_4.png"}
                  alt=""
                />
                <p>Dubai</p>
              </div>
              <p>
                A leading tech and startup exhibition highlighting future-driven
                innovations in AI, fintech, and cybersecurity.
              </p>
              <button className="btn btn-primary">Explore</button>
            </div>
          </div>
        </div>
      </div>

      {/* why choose us */}
      <section className="why-choose-us">
        <div>
          <img
            src={IMAGE_BASE_URL + "images/why_choose_us.png"}
            alt="Why Choose Us image"
          />
          <h3>Your Journey, Our Priority.</h3>
          <p>Your Trusted Partner for Complete Trade Fair Travel Management</p>
        </div>
        <div className="sticker-cards">
          {whyChooseUsData?.map((data, i) => (
            <div key={`card_${i}`} className="card">
              <img src={data?.img} alt="" />
              <p>{data?.text}</p>
            </div>
          ))}
        </div>
      </section>

      <GoogleReviews />

      {/* <YouTubeCarousel /> */}

      <Speakers />
      {/* <SpeakerCarousel /> */}

      {/* seamless process */}
      <section className="seamless-process-section container">
        <div className="left">
          <img
            className="left-image"
            src={IMAGE_BASE_URL + "images/seamless_section_img.png"}
            alt="Seamless image"
          />
        </div>
        <div className="right">
          <div className="heading">
            <img
              src={IMAGE_BASE_URL + "images/seamless_process.png"}
              alt="seamless process image"
            />
            <h4>Simple & Hassle-Free Trade Fair Travel</h4>
          </div>
          <div className="right-side-content">
            <div className="content">
              <div className="card">
                <img
                  src={IMAGE_BASE_URL + "icon/destination.png"}
                  alt="Destination icon"
                />
                <div>
                  <h5>Choose Destination</h5>
                  <p>
                    Pick your trade fair, and we <br /> handle the rest.
                  </p>
                </div>
              </div>
              <div className="card">
                <img
                  src={IMAGE_BASE_URL + "icon/booking.png"}
                  alt="Booking icon"
                />
                <div>
                  <h5>Easy Booking</h5>
                  <p>
                    Confirm your trip with a simple <br /> process.
                  </p>
                </div>
              </div>
              <div className="card">
                <img
                  src={IMAGE_BASE_URL + "icon/return.png"}
                  alt="Return icon"
                />
                <div>
                  <h5>Smooth Return</h5>
                  <p>
                    Travel home comfortably <br /> after a successful event.
                  </p>
                </div>
              </div>
            </div>
            <div className="content">
              <div className="card">
                <img
                  src={IMAGE_BASE_URL + "icon/travel.png"}
                  alt="Travel icon"
                />
                <div>
                  <h5>Full Travel Management</h5>
                  <p>
                    Flights, hotels, visas, and <br /> transfers—covered.
                  </p>
                </div>
              </div>
              <div className="card">
                <img
                  src={IMAGE_BASE_URL + "icon/attendance.png"}
                  alt="Attendance icon"
                />
                <div>
                  <h5>Stress-Free Attendance</h5>
                  <p>
                    Focus on business while we <br /> manage logistics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LatestBlogs />
    </div>
  );
}

export default Home;
