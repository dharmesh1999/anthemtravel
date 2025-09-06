import React from "react";
import BlogCard from "./BlogCard";
import { IMAGE_BASE_URL } from "../utility/constraints";
import casestudimg  from "../assets/casestudios.png";
import case1 from "../assets/case1.jpg";
import case2 from "../assets/case2.jpg";
import case3 from "../assets/case3.jpg";

function LatestBlogs() {
  return (
    <section className="latest-blogs container">
      <div className="info">
        <img
          src={casestudimg}
          alt="latest blogs image"
        />
        <h3>Recent Group Trips</h3>
      </div>
      <div className="blogs-container">
        <BlogCard
          image={case1}
          day={12}
          text={"32 Employees"}
          title="Tailored Cultural Experiences for Travelers"
          avatar={IMAGE_BASE_URL + "images/client_1.png"}
          postBy="QicApp"
          link="#"
        />
        <BlogCard
          image={case2}
          day={8}
          text={"18 Students"}
          title="Experience the China Glass Tour 2025"
          avatar={IMAGE_BASE_URL + "images/client_1.png"}
          postBy="QicApp"
          link="https://www.qicapp.com/"
        />
        <BlogCard
          image={case3}
          day={22}
          text={"54 Delegates"}
          title="Corporate & MICE Event – Dubai"
          avatar={IMAGE_BASE_URL + "images/client_1.png"}
          postBy="QicApp"
          link="https://www.qicapp.com/"
        />
      </div>
    </section>
  );
}

export default LatestBlogs;
