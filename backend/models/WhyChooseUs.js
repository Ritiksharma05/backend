const mongoose = require('mongoose');

const whyChooseUsSchema = new mongoose.Schema({
  title: { type: String, default: 'Why Choose PIKSORA?' },
  subtitle: { type: String, default: 'We don\'t just build brands — we build legacies.' },
  features: [{
    title: { type: String },
    description: { type: String },
    icon: { type: String, default: 'check' },
    order: { type: Number, default: 0 }
  }],
  stats: [{
    number: { type: String },
    label: { type: String },
    suffix: { type: String, default: '' }
  }],
  testimonial: {
    text: { type: String },
    author: { type: String },
    role: { type: String }
  },
  updatedAt: { type: Date, default: Date.now }
});

whyChooseUsSchema.pre('save', function() {
  this.updatedAt = Date.now();
});

module.exports = mongoose.model('WhyChooseUs', whyChooseUsSchema);