import React from "react";
import { IMAGE_BASE_URL } from "../utility/constraints";

function HeroFindTrade() {
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <div className="hero-find-trade">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="industry">By Industry</label>
          <select className="select" id="industry">
            <option value="">Select Industry</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="location">By Location</label>
          <select className="select" id="location">
            <option value="">Select Location</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="month">By Month</label>
          <select className="select" id="month">
            <option value="">Select Month</option>
          </select>
        </div>
        <button className="btn btn-primary">
          Find Trade Fairs
          <img src={IMAGE_BASE_URL + "icon/left_arrow.png"} alt="Left Arrow" />
        </button>
      </form>
    </div>
  );
}

export default HeroFindTrade;
