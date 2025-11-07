import React from "react";
import "./Banner.scss";

const Banner = () => {
  return (
    <section className="banner">
      <div className="banner__content">
        <h1 className="banner__title">Modern Product Launch</h1>
        <p className="banner__subtitle">
          The perfect way to showcase your new product with a sleek modern design.
        </p>
        <button className="banner__btn">Get Started</button>
      </div>
      <div className="banner__image">
        <img src="/assets/banner-image.png" alt="Product" />
      </div>
    </section>
  );
};

export default Banner;
