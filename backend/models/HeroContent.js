const mongoose = require('mongoose');

const heroContentSchema = new mongoose.Schema({
  title: { type: String, default: 'Elevate Your Brand' },
  subtitle: { type: String, default: 'PIKSORA' },
  description: { type: String, default: 'We craft premium digital experiences that captivate audiences, drive conversions, and establish brands as industry leaders.' },
  ctaText: { type: String, default: 'Start Your Journey' },
  ctaLink: { type: String, default: '#contact' },
  secondaryCtaText: { type: String, default: 'View Our Work' },
  secondaryCtaLink: { type: String, default: '#portfolio' },
  updatedAt: { type: Date, default: Date.now }
});

heroContentSchema.pre('save', function() {
  this.updatedAt = Date.now();
});

module.exports = mongoose.model('HeroContent', heroContentSchema);