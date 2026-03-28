import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <Link to="/" className="logo">
          PIK<span>SORA</span>
        </Link>
        <ul className="nav-links">
          <li><Link to="/" className={isActive('/') ? 'active-link' : ''}>Home</Link></li>
          <li><Link to="/services" className={isActive('/services') ? 'active-link' : ''}>Services</Link></li>
          <li><Link to="/portfolio" className={isActive('/portfolio') ? 'active-link' : ''}>Portfolio</Link></li>
          <li><Link to="/booking" className={isActive('/booking') ? 'active-link' : ''}>Book Now</Link></li>
          <li><Link to="/contact" className={isActive('/contact') ? 'active-link' : ''}>Contact</Link></li>
        </ul>
        <Link to="/booking" className="nav-cta">Get Started</Link>
        <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {mobileOpen && (
        <div className="mobile-menu" style={{
          position: 'fixed',
          top: '70px',
          left: 0,
          right: 0,
          background: 'rgba(11, 61, 59, 0.98)',
          padding: '20px',
          zIndex: 999
        }}>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ padding: '15px 0' }}><Link to="/" onClick={() => setMobileOpen(false)}>Home</Link></li>
            <li style={{ padding: '15px 0' }}><Link to="/services" onClick={() => setMobileOpen(false)}>Services</Link></li>
            <li style={{ padding: '15px 0' }}><Link to="/portfolio" onClick={() => setMobileOpen(false)}>Portfolio</Link></li>
            <li style={{ padding: '15px 0' }}><Link to="/booking" onClick={() => setMobileOpen(false)}>Book Now</Link></li>
            <li style={{ padding: '15px 0' }}><Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
