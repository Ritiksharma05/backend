import React, { useState, useEffect, useCallback } from 'react';
import { getServices } from '../api';
import { useServicesSocket } from '../hooks/useSocket';
import { FaCheck, FaStar, FaRocket, FaPalette, FaChartLine, FaBullhorn, FaCode } from 'react-icons/fa';

const iconMap = {
  star: <FaStar />,
  rocket: <FaRocket />,
  palette: <FaPalette />,
  chart: <FaChartLine />,
  bullhorn: <FaBullhorn />,
  code: <FaCode />
};

// Format price in INR
const formatPrice = (service) => {
  if (service.priceDisplay) return service.priceDisplay;
  if (service.priceInINR && service.priceInINR > 0) {
    return `₹${service.priceInINR.toLocaleString('en-IN')}`;
  }
  if (service.formattedPrice) return service.formattedPrice;
  if (service.price) return service.price;
  return 'Contact for pricing';
};

function Services() {
  const [services, setServices] = useState([]);

  // Load services from API
  useEffect(() => {
    getServices()
      .then(res => setServices(res.data))
      .catch(() => {
        // Fallback data with INR prices
        setServices([
          {
            _id: '1',
            title: 'Brand Strategy',
            description: 'Comprehensive brand development that positions your business as an industry leader.',
            icon: 'star',
            features: ['Brand Identity Design', 'Market Research', 'Competitor Analysis', 'Brand Guidelines'],
            priceInINR: 25000,
            priceDisplay: '₹25,000'
          },
          {
            _id: '2',
            title: 'Digital Marketing',
            description: 'Data-driven campaigns that maximize ROI and accelerate your growth.',
            icon: 'chart',
            features: ['SEO Optimization', 'PPC Campaigns', 'Social Media Marketing', 'Analytics & Reporting'],
            priceInINR: 15000,
            priceDisplay: '₹15,000/mo'
          },
          {
            _id: '3',
            title: 'Web Development',
            description: 'Custom websites and applications built with cutting-edge technology.',
            icon: 'code',
            features: ['Responsive Design', 'E-commerce Solutions', 'CMS Development', 'Performance Optimization'],
            priceInINR: 50000,
            priceDisplay: '₹50,000'
          },
          {
            _id: '4',
            title: 'Content Creation',
            description: 'Compelling content that tells your story and engages your audience.',
            icon: 'palette',
            features: ['Copywriting', 'Video Production', 'Photography', 'Graphic Design'],
            priceInINR: 8000,
            priceDisplay: '₹8,000'
          },
          {
            _id: '5',
            title: 'Social Media Management',
            description: 'Strategic social presence that builds community and drives engagement.',
            icon: 'bullhorn',
            features: ['Content Calendar', 'Community Management', 'Influencer Partnerships', 'Paid Social'],
            priceInINR: 12000,
            priceDisplay: '₹12,000/mo'
          },
          {
            _id: '6',
            title: 'Growth Consulting',
            description: 'Expert guidance to scale your business and achieve sustainable growth.',
            icon: 'rocket',
            features: ['Business Strategy', 'Market Expansion', 'Revenue Optimization', 'Team Training'],
            priceDisplay: 'Custom Pricing'
          }
        ]);
      });
  }, []);

  // Handle real-time updates
  const handleSocketUpdate = useCallback((type, data) => {
    setServices(prev => {
      switch (type) {
        case 'created':
          return [...prev, data];
        case 'updated':
          return prev.map(s => s._id === data._id ? data : s);
        case 'deleted':
          return prev.filter(s => s._id !== data._id);
        default:
          return prev;
      }
    });
  }, []);

  // Subscribe to socket events
  useServicesSocket(handleSocketUpdate);

  return (
    <section className="services section" id="services">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Premium solutions tailored to elevate your brand and drive exceptional results
          </p>
        </div>
        <div className="services-grid">
          {services.filter(s => s.isActive !== false).map((service) => (
            <div key={service._id} className="service-card">
              <div className="service-icon">
                {iconMap[service.icon] || <FaStar />}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features && service.features.map((feature, idx) => (
                  <li key={idx}>
                    <FaCheck style={{ color: '#D4AF37' }} />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="service-price">
                <span>{formatPrice(service)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;