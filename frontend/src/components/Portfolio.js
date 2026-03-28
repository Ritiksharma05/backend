import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPortfolio } from '../api';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function Portfolio() {
  const [portfolios, setPortfolios] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [categories, setCategories] = useState(['all']);

  useEffect(() => {
    getPortfolio()
      .then(res => {
        setPortfolios(res.data);
        const cats = [...new Set(res.data.map(p => p.category).filter(Boolean))];
        setCategories(['all', ...cats]);
      })
      .catch(() => {
        const mockData = [
          {
            _id: '1',
            title: 'Luxe Fashion Brand',
            description: 'Complete rebrand and digital marketing campaign for a premium fashion label.',
            category: 'Branding',
            image: null,
            client: 'Luxe Fashion Co.',
            results: ['300% increase in brand awareness', '150% growth in social following']
          },
          {
            _id: '2',
            title: 'TechStart Platform',
            description: 'Full-stack web application development for a SaaS startup.',
            category: 'Development',
            image: null,
            client: 'TechStart Inc.',
            results: ['50,000+ active users', '$2M in Series A funding']
          },
          {
            _id: '3',
            title: 'GreenLife Campaign',
            description: 'Multi-channel marketing campaign for eco-friendly products.',
            category: 'Marketing',
            image: null,
            client: 'GreenLife Products',
            results: ['400% ROI on ad spend', '25% conversion rate increase']
          },
          {
            _id: '4',
            title: 'Artisan Restaurant',
            description: 'Brand identity and website design for a Michelin-starred restaurant.',
            category: 'Branding',
            image: null,
            client: 'Artisan Kitchen',
            results: ['Featured in Vogue', 'Bookings up 200%']
          },
          {
            _id: '5',
            title: 'FitPro App',
            description: 'Mobile app design and marketing for a fitness platform.',
            category: 'Development',
            image: null,
            client: 'FitPro Health',
            results: ['1M+ downloads', '4.8 star rating']
          },
          {
            _id: '6',
            title: 'EcoDrive Motors',
            description: 'Launch campaign for an electric vehicle brand.',
            category: 'Marketing',
            image: null,
            client: 'EcoDrive',
            results: ['10,000 pre-orders', 'National media coverage']
          }
        ];
        setPortfolios(mockData);
        setCategories(['all', 'Branding', 'Development', 'Marketing']);
      });
  }, []);

  const filtered = activeFilter === 'all'
    ? portfolios
    : portfolios.filter(p => p.category === activeFilter);

  const getImageUrl = (image) => {
    if (!image) return null;
    if (image.startsWith('http')) return image;
    return `${API_BASE}${image}`;
  };

  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="section-title">Our Portfolio</h2>
          <p className="section-subtitle">
            Explore our award-winning projects and see how we transform brands
          </p>
        </div>
        <div className="portfolio-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
        <div className="portfolio-grid">
          {filtered.map(item => (
            <div key={item._id} className="portfolio-card">
              <div className="portfolio-image">
                {item.image ? (
                  <img src={getImageUrl(item.image)} alt={item.title} />
                ) : (
                  <div style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(135deg, #0B3D3B, #0f4d4a)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3rem',
                    color: '#D4AF37'
                  }}>
                    {item.title.charAt(0)}
                  </div>
                )}
                <div className="portfolio-overlay">
                  <Link to="/contact">View Project</Link>
                </div>
              </div>
              <div className="portfolio-content">
                <span className="portfolio-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
