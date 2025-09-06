import React from "react";
import { IMAGE_BASE_URL } from "../utility/constraints";
import calndr from "../assets/calndr.png";
import tripperson from "../assets/trip-person.png";

function BlogCard(props) {
  return (
    <div className="blog-card">
      <img className="main-image" src={props?.image} alt="" />
      <div className="blog-info">
        <div className="comment-and-duration" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <p style={{ display: 'flex', alignItems: 'center', gap: 6, margin: 0 }}>
            <img src={calndr} alt="day icon"
              style={{ width: 20, height: 20 }}
            />
            <span>{props?.day} Days</span>
          </p>
          <p style={{ display: 'flex', alignItems: 'center', gap: 6, margin: 0 }}>
            <img
              src={tripperson}
              alt="members icon"
              style={{ width: 20, height: 20 }}
            />
            <span>{props?.text}</span>
          </p>
        </div>

        <h3>{props?.title}</h3>
        <div className="post-footer">
          <div className="post-by">
            <img src={props?.avatar} alt="" />
            <p>By {props?.postBy}</p>
          </div>
          <a href={props?.link}>Read More</a>
        </div>
      </div>
    </div>
  );
}

export default BlogCard;
