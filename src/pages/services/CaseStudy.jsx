import "./StudentsGroupTravel/studentsGroupTravel.css";

import LatestBlogs from "../../components/LatestBlogs";
import ScrollToTop from "../../components/ScrollToTop";
import { featuresData } from "./CaseStudyData";

const CaseStudy = () => {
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
            src="/case/hero.png"
            alt="Students Group Travel"
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="flex justify-center mb-2">
            <img src="/case/vietnam.png" alt="title" />
          </div>
          <h1>Tailored Cultural Experiences for Travelers</h1>
          <p>
            A curated exploration across Vietnam’s vibrant cities, tranquil
            landscapes, and rich culinary heritage — crafted exclusively by
            Anthem Travel.
          </p>
          <button className="cta-button">Explore Vietnam</button>
        </div>
      </section>
      <section className="max-w-7xl mx-auto !py-20">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="!mx-6">
            <img src="/case/explore.png" alt="Students Group Travel" />
            <h3 className="mt-3">
              Curated Journeys for Unforgettable Experiences
            </h3>
          </div>
          <div className="md:!ml-[10%] !mx-6 !mt-6">
            <p className="text-[#444444]">
              Embark on a journey through Vietnam’s vibrant cities, tranquil
              landscapes, and rich culinary heritage. From seamless travel
              planning to immersive cultural encounters, Anthem Travel crafts
              each moment for lasting memories.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-6 !mt-10">
          {featuresData.map((feature) => {
            return (
              <div
                key={feature.id}
                className="bg-white rounded-lg !p-6 transition-shadow duration-300"
              >
                <div>
                  <div className="mb-4 rounded-full">
                    <img src={feature.icon} className="size-[50px]" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[#444444] text-[14px] leading-8">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="!py-10 bg-[#7C94FF26]">
        <div className="max-w-7xl  mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="!mx-6">
              <img src="/case/scenic.png" alt="Students Group Travel" />
              <h3 className="mt-3">
                Destination Gallery (Handpicked Highlights)
              </h3>
            </div>
            <div className="md:!ml-[10%] !mx-6 !mt-6">
              <p className="text-[#444444]">
                Discover Vietnam through a curated collection of its most
                captivating locations. Each destination offers a unique blend of
                culture, scenery, and unforgettable moments.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 !mt-8 !px-6">
            <img src="/case/h1.png" alt="h1" className="w-full" />
            <img src="/case/h2.png" alt="h1" className="w-full" />
            <img src="/case/h3.png" alt="h1" className="w-full" />

            <div className="grid grid-cols-2">
              <img src="/case/h4.png" alt="h1" className="w-full" />
              <img src="/case/h5.png" alt="h1" className="w-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto !py-14">
        <div>
          <img
            src="/case/traveler.png"
            className="mx-auto"
            alt="Students Group Travel"
          />
          <h3 className="mt-3 text-center">Hear from Our Travelers</h3>
          <p className="text-[#444444] text-center max-w-6xl mx-auto !px-6 !mt-6">
            Embark on a journey through Vietnam’s vibrant cities, tranquil
            landscapes, and rich culinary heritage. From seamless travel
            planning to immersive cultural encounters, Anthem Travel crafts each
            moment for lasting memories.
          </p>
        </div>
        <div className="relative !mt-6">
          <img src="/case/travel.png" className="w-full max-md:hidden" />

          <div
            className="block md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 
                  bg-white p-3 rounded-2xl w-[350px] border border-[#444444] max-md:!mx-auto"
          >
            <p className="leading-8 text-center text-base">
              “Vietnam was beyond anything I had imagined. Every detail was
              perfectly organized—Anthem Travel made it effortless to enjoy
              every moment.”
            </p>
            <hr className="my-2" />
            <div className="mx-auto gap-3 flex items-center justify-center">
              <img src="/case/avtar.svg" className="w-10 h-10" />
              <div>
                <h5>Priya Sharma</h5>
                <p className="mb-0">India</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className=" !py-10 bg-[#7C94FF26] !px-6">
        <div className="max-w-7xl mx-auto bg-white grid grid-cols-3  rounded-3xl overflow-hidden">
          <div className="col-span-3 md:col-span-1">
            <img src="/case/contact.png" className="w-full" />
          </div>
          <div className="flex col-span-3 !py-6 md:col-span-2 justify-center items-center flex-col">
            <h3 className="text-center px-4 text-black text-2xl md:!text-[32px] font-semibold">
              Ready for your own Vietnam
              <br className="max-md:hidden" /> experience?
            </h3>
            <div className="shadow-md bg-white rounded-full !mx-4 !p-2 flex !mt-8">
              <input
                name="email"
                placeholder="Enter your email"
                className="px-4 w-full"
              />
              <button className="px-4 bg-[#FBB03B] py-2 text-white font-semibold !rounded-full ">
                Subscribe
              </button>
            </div>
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

export default CaseStudy;
