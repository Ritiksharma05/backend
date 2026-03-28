const mongoose = require('mongoose');

const bookingSlotSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
  clientName: { type: String },
  clientEmail: { type: String },
  clientPhone: { type: String },
  notes: { type: String },
  status: { type: String, enum: ['available', 'booked', 'confirmed', 'completed', 'cancelled'], default: 'available' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

bookingSlotSchema.pre('save', function() {
  this.updatedAt = Date.now();
});

module.exports = mongoose.model('BookingSlot', bookingSlotSchema);