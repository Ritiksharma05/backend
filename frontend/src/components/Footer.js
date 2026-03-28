import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaLinkedin, FaFacebook, FaDribbble } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">PIK<span>SORA</span></Link>
            <p>
              Premium marketing agency crafting exceptional digital experiences
              that elevate brands and drive remarkable growth.
            </p>
            <div className="footer-social">
              <a href="https://instagram.com/piksora" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              <a href="https://twitter.com/piksora" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              <a href="https://linkedin.com/company/piksora" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
              <a href="https://facebook.com/piksora" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
              <a href="https://dribbble.com/piksora" target="_blank" rel="noopener noreferrer"><FaDribbble /></a>
            </div>
          </div>
          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">Brand Strategy</Link></li>
              <li><Link to="/services">Digital Marketing</Link></li>
              <li><Link to="/services">Web Development</Link></li>
              <li><Link to="/services">Content Creation</Link></li>
              <li><Link to="/services">Social Media</Link></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><Link to="/">About Us</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/admin">Admin</Link></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/booking">Book Consultation</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/portfolio">Case Studies</Link></li>
              <li><Link to="/contact">Get in Touch</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 PIKSORA. All rights reserved.</p>
          <p>Crafted with passion for premium brands</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
