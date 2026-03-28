const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  whatsapp: { type: String, default: '+91 98765 43210' },
  instagram: { type: String, default: '@piksora' },
  email: { type: String, default: 'hello@piksora.com' },
  address: { type: String, default: '' },
  workingHours: { type: String, default: 'Mon - Fri: 9AM - 6PM' },
  facebook: { type: String, default: '' },
  twitter: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  updatedAt: { type: Date, default: Date.now }
});

contactSchema.pre('save', function() {
  this.updatedAt = Date.now();
});

module.exports = mongoose.model('Contact', contactSchema);