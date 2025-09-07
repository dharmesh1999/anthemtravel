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
          <img
            src={imgImage6}
            alt="Students Group Travel"
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="flex justify-center mb-2">
            <img src="/student/title.png" alt="title" />
          </div>
          <h1>Curated Educational Trips for Student Groups</h1>
          <p>
            From local field excursions to international study tours, we design
            safe, engaging, and purpose-driven travel experiences.
          </p>
          <button className="cta-button">Book a Consultation</button>
        </div>
      </section>

      {/* What We Handle Section */}
      <section className="!my-20">
        <div className="grid grid-cols-1  max-w-7xl mx-auto md:grid-cols-2">
          <div className="image-content flex justify-center items-center !mx-6">
            <div className="main-image ">
              <img src={imgImage4} alt="Student Group Travel" />
            </div>
            <div className="secondary-image max-lg:!hidden">
              <img src={imgImage5} alt="Educational Trip" />
            </div>
          </div>
          <div className="max-md:!m-6">
            <div className="mb-3">
              <img
                src="/student/student-travel.png"
                alt="who we are section image"
              />
            </div>
            <h2>
              Purposeful Journeys.
              <br className="max-md:hidden" /> Lifelong Impact.
            </h2>
            <p>
              We partner with schools, colleges, and academic institutions to
              deliver safe, engaging, and educational travel programs—designed
              to inspire, connect, and empower students beyond the classroom.
            </p>
            <h3>What we handle:</h3>
            <ul className="features-list">
              <li>Curriculum-based domestic & international tours</li>
              <li>Travel, stay, and meals coordination</li>
              <li>Educational and cultural experiences</li>
              <li>Pre-trip support & safety protocols</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-[#7C94FF26] !py-6">
        <div className="max-w-7xl !px-6 mx-auto grid grid-cols-12">
          <div className="col-span-12 order-1 lg:order-2 lg:col-span-7">
            <div>
              <img
                src="/student/partner.png"
                alt="Students Group Travel"
                className="w-[220px]"
              />
            </div>
            <h2 className="text-2xl !mt-6">
              Why Choose Anthem for Students Travel?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 mt-4">
              {studentsGroupTravelData.whyChooseUs.map((feature, index) => (
                <div key={index}>
                  <div>
                    <img
                      src={feature.icon}
                      alt={feature.title}
                      className="mb-2"
                    />
                  </div>
                  <h3 className="!text-xl  !font-semibold">{feature.title}</h3>
                  <p className="leading-8">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 order-2 lg:order-1 flex items-center">
            <div className="rounded-4xl overflow-hidden !my-auto">
              <img
                src={imgImage3}
                className="!w-full"
                alt="Educational Destinations"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What You Will Get Section */}
      <section className="grid grid-cols-1 !py-10 lg:grid-cols-2">
        <div className="!py-10 !mx-6 lg:!ml-[40%]">
          <div className="max-lg:flex max-lg:items-center max-lg:justify-center flex-col">
            <img
              src="/student/student.png"
              alt="who we are section image"
              className="mb-4 w-[220px] max-lg:mx-auto"
            />
            <h4 className="text-2xl ">
              Personalized Planning. Student-First Approach.
            </h4>
            <p className="text-base max-lg:text-center leading-8 text-[#7C7C7C]">
              Every student group is different—and so is our approach.From
              customized itineraries to real-time updates and end-to-end
              coordination, we ensure a safe, enriching, and well-managed travel
              experience for students, parents, and educators alike.
            </p>
            <img src="/student/student-bg.png" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-0">
          <div className=" flex items-center justify-end">
            <div className="rounded-l-2xl shadow-2xl h-fit lg:!ml-10 !py-12 !px-8">
              <div className="flex gap-3 !mb-6">
                <img src="/student/check.svg" alt="check" />
                <p className="m-0">
                  Dedicated Trip <br className="max-md:hidden" />
                  Coordinators
                </p>
              </div>
              <div className="flex gap-3">
                <img src="/student/check.svg" alt="check" />
                <p className="m-0">
                  Pre-Travel Briefings &<br className="max-md:hidden" />{" "}
                  Checklists
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#F6F7FF] flex items-center ">
            <div className="rounded-r-2xl  shadow-2xl h-fit mr-10 !py-12 !px-8">
              <div className="flex gap-3 !mb-6">
                <img src="/student/check.svg" alt="check" />
                <p className="m-0">
                  Smart Budget <br className="max-md:hidden" />
                  Planning
                </p>
              </div>
              <div className="flex gap-3">
                <img src="/student/check.svg" alt="check" />
                <p className="m-0">
                  Live Tracking & <br className="max-md:hidden" /> Emergency
                  Support
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="section-header">
          <div className="flex justify-center mb-2">
            <img src="/student/process.png" alt="title" />
          </div>
          <h2>How It Works</h2>
          <p className="!text-[14px] !mb-0">
            Our four-step process ensures a secure, educational, and
            well-organized travel experience for student groups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl !px-6 mx-auto">
          {studentsGroupTravelData.processSteps.map((step, index) => (
            <div
              key={index}
              className="bg-white relative rounded-xl shadow-xl !py-8 !px-6"
            >
              <img
                src={step.bg}
                alt="bg"
                className="absolute top-0 left-0 w-full h-full"
              />
              <div>{step.number}</div>
              <div className="flex justify-center mb-2">
                <img src={step.icon} alt={step.title} />
              </div>
              <h3 className="!text-[18px] text-center !mt-6">{step.title}</h3>
              <p className="!text-[14px] !px-6 text-center !mt-6">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto !py-10">
        <div className="grid mx-6 grid-cols-1 gap-0 md:grid-cols-2 !px-6">
          <div className="rounded-t-2xl md:rounded-t-none md:rounded-l-2xl overflow-hidden ">
            <img
              src={imgRectangle14346}
              className="h-full"
              alt="Student Group Planning"
            />
          </div>
          <div className="!p-6 border border-t-0 md:!border-l-0 rounded-b-2xl md:rounded-l-none md:rounded-r-2xl">
            <h2>Plan Your Student Group Trip</h2>
            <p>
              Share your details, and our travel experts will create a
              customized itinerary for your student group—covering travel,
              accommodation, activities, and more.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your name</label>
                <div className="input-wrapper">
                  <img
                    src={imgMdiLightAccount}
                    alt="Account icon"
                    className="input-icon"
                  />
                  <input type="text" placeholder="Ramesh Shimpi" required />
                </div>
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-wrapper">
                  <img
                    src={imgMdiLightPhone}
                    alt="Phone icon"
                    className="input-icon"
                  />
                  <input type="tel" placeholder="+91 78 7402 8510" required />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrapper">
                  <img
                    src={imgMdiLightEmail}
                    alt="Email icon"
                    className="input-icon"
                  />
                  <input
                    type="email"
                    placeholder="ramesh.s@gmail.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Institution / School Name</label>
                <div className="input-wrapper">
                  <img
                    src={imgMdiCollegeOutline}
                    alt="College icon"
                    className="input-icon"
                  />
                  <input
                    type="text"
                    placeholder="Delhi Public School"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="submit-button">
                Plan Now
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7 17L17 7M17 7H7M17 7V17"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      {/* <Speakers /> */}

      {/* Case Studies Section */}
      <LatestBlogs />
    </div>
  );
};

export default StudentsGroupTravel;
