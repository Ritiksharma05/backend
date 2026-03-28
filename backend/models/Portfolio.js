const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String },
  images: [{ type: String }],
  client: { type: String },
  duration: { type: String },
  results: [{ type: String }],
  testimonial: { type: String },
  testimonialAuthor: { type: String },
  technologies: [{ type: String }],
  projectUrl: { type: String },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

portfolioSchema.pre('save', function() {
  this.updatedAt = Date.now();
});

module.exports = mongoose.model('Portfolio', portfolioSchema);