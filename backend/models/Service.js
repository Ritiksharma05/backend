const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Service title is required'],
    trim: true
  },
  description: { 
    type: String, 
    required: [true, 'Service description is required'],
    trim: true
  },
  icon: { 
    type: String, 
    default: 'star',
    trim: true
  },
  features: [{ 
    type: String,
    trim: true
  }],
  priceInINR: {
    type: Number,
    default: 0
  },
  priceDisplay: {
    type: String,
    default: 'Contact for pricing'
  },
  category: {
    type: String,
    trim: true,
    default: 'General'
  },
  order: { 
    type: Number, 
    default: 0 
  },
  isActive: { 
    type: Boolean, 
    default: true 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Virtual for formatted price in INR
serviceSchema.virtual('formattedPrice').get(function() {
  if (!this.priceInINR || this.priceInINR === 0) {
    return this.priceDisplay || 'Contact for pricing';
  }
  return `₹${this.priceInINR.toLocaleString('en-IN')}`;
});

// Ensure virtuals are included in JSON
serviceSchema.set('toJSON', { virtuals: true });
serviceSchema.set('toObject', { virtuals: true });

serviceSchema.pre('save', function() {
  this.updatedAt = Date.now();
  
  // Auto-format price display if priceInINR is set
  if (this.priceInINR && this.priceInINR > 0) {
    this.priceDisplay = `₹${this.priceInINR.toLocaleString('en-IN')}`;
  }
});

serviceSchema.index({ isActive: 1, order: 1 });
serviceSchema.index({ category: 1 });

module.exports = mongoose.model('Service', serviceSchema);