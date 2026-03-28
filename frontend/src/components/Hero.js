import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getHero } from '../api';

function Hero() {
  const [content, setContent] = useState({
    title: 'Elevate Your Brand',
    subtitle: 'PIKSORA',
    description: 'We craft premium digital experiences that captivate audiences, drive conversions, and establish brands as industry leaders.',
    ctaText: 'Start Your Journey',
    secondaryCtaText: 'View Our Work'
  });

  useEffect(() => {
    getHero().then(res => setContent(res.data)).catch(() => {});
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-content fade-in-up">
        <div className="hero-badge">Premium Marketing Agency</div>
        <h1>
          {content.title}
          <span>{content.subtitle}</span>
        </h1>
        <p>{content.description}</p>
        <div className="hero-cta">
          <Link to="/booking" className="btn btn-primary">{content.ctaText}</Link>
          <Link to="/portfolio" className="btn btn-secondary">{content.secondaryCtaText}</Link>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-number">500+</div>
            <div className="hero-stat-label">Projects Delivered</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-number">98%</div>
            <div className="hero-stat-label">Client Satisfaction</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-number">50+</div>
            <div className="hero-stat-label">Industry Awards</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
