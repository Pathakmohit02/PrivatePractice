
import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      {/* Desktop view: background image on hero-section, content overlaid */}
      <div className="hero-desktop-content-wrapper">
        <div className="hero-content">
          <h1 className="hero-title-main">The Private Practice</h1>
          <p className="hero-quote-main">“When a person realizes he has been deeply heard, his eyes moisten. I think in some real sense he is weeping joy. It is as though he were saying, “Thank God, somebody heard me. Someone knows what it’s like to be me” – Carl R. Rogers</p>
          <button className="hero-button-main">Get Started</button>
        </div>
      </div>

      {/* Mobile view: image in separate container, text/button in separate container with white background */}
      <div className="hero-mobile-content-wrapper">
        <div className="hero-mobile-image-container"></div>
        <div className="hero-content hero-content-mobile-bg">
          <h1 className="hero-title-main">The Private Practice</h1>
          <p className="hero-quote-main">“When a person realizes he has been deeply heard, his eyes moisten. I think in some real sense he is weeping joy. It is as though he were saying, “Thank God, somebody heard me. Someone knows what it’s like to be me” – Carl R. Rogers</p>
          <button className="hero-button-main">Get Started</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
