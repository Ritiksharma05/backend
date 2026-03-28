import React, { useState, useEffect } from 'react';
import { getWhyChooseUs } from '../api';
import { FaCheck, FaTrophy, FaUsers, FaLightbulb, FaClock } from 'react-icons/fa';

function WhyChooseUs() {
  const [content, setContent] = useState(null);

  useEffect(() => {
    getWhyChooseUs()
      .then(res => setContent(res.data))
      .catch(() => {
        setContent({
          title: 'Why Choose PIKSORA?',
          subtitle: 'We don\'t just build brands — we build legacies.',
          features: [
            {
              title: 'Award-Winning Team',
              description: 'Our experts have won 50+ industry awards for exceptional creative work.',
              icon: 'trophy'
            },
            {
              title: 'Client-First Approach',
              description: 'Every strategy is tailored to your unique goals and challenges.',
              icon: 'users'
            },
            {
              title: 'Innovative Solutions',
              description: 'We leverage cutting-edge technology to deliver ahead of the curve.',
              icon: 'lightbulb'
            },
            {
              title: '24/7 Support',
              description: 'Round-the-clock dedicated support to ensure your success.',
              icon: 'clock'
            }
          ],
          stats: [
            { number: '500+', label: 'Projects Completed' },
            { number: '98%', label: 'Client Retention' },
            { number: '50+', label: 'Industry Awards' },
            { number: '10+', label: 'Years Experience' }
          ]
        });
      });
  }, []);

  const iconMap = {
    trophy: <FaTrophy />,
    users: <FaUsers />,
    lightbulb: <FaLightbulb />,
    clock: <FaClock />,
    check: <FaCheck />
  };

  if (!content) return null;

  return (
    <section className="why-us section" id="why-us">
      <div className="container">
        <div className="why-us-grid">
          <div className="why-us-content">
            <h2>{content.title}</h2>
            <p>{content.subtitle}</p>
            <div className="why-us-features">
              {content.features && content.features.map((feature, idx) => (
                <div key={idx} className="why-us-feature">
                  <div className="why-us-feature-icon">
                    {iconMap[feature.icon] || <FaCheck />}
                  </div>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="why-us-stats">
            {content.stats && content.stats.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;