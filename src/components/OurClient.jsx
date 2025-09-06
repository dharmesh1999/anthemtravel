import React from "react";
import { companyDataRow1, companyDataRow2 } from "../utility/constraints";

function OurClient() {
  return (
    <section className="our-company carousel-container">
      <div className="">
        <div className="scroll-wrapper">
          <div className="scroll-row">
            {companyDataRow1?.map((logo, index) => (
              <img key={index} src={logo} alt="Company Logo" className="logo" />
            ))}
            {companyDataRow1.map((logo, index) => (
              <img
                key={index + "copy1"}
                src={logo}
                alt="Company Logo"
                className="logo"
              />
            ))}
          </div>
        </div>
        <div className="scroll-wrapper">
          <div className="scroll-row reverse row-2">
            {companyDataRow2.map((logo, index) => (
              <img
                key={index + "row2"}
                src={logo}
                alt="Company Logo"
                className="logo"
              />
            ))}
            {companyDataRow2.map((logo, index) => (
              <img
                key={index + "copy2"}
                src={logo}
                alt="Company Logo"
                className="logo"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurClient;
