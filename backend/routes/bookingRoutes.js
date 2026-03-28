const express = require('express');
const router = express.Router();
const BookingSlot = require('../models/Booking');
const { protect } = require('../middleware/auth');

// Get available booking slots
router.get('/available', async (req, res) => {
  try {
    const { date } = req.query;
    let query = { isAvailable: true, status: 'available' };
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      query.date = { $gte: startOfDay, $lte: endOfDay };
    }
    const slots = await BookingSlot.find(query).sort('date startTime');
    res.json(slots);
  } catch (error) {
    console.error('Get available slots error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get all booking slots (admin)
router.get('/all', protect, async (req, res) => {
  try {
    const { date, status } = req.query;
    let query = {};
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      query.date = { $gte: startOfDay, $lte: endOfDay };
    }
    if (status) query.status = status;
    const slots = await BookingSlot.find(query).sort('date startTime');
    res.json(slots);
  } catch (error) {
    console.error('Get all slots error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Book a slot
router.post('/book', async (req, res) => {
  try {
    const { slotId, clientName, clientEmail, clientPhone, notes } = req.body;
    
    if (!slotId || !clientName || !clientEmail) {
      return res.status(400).json({ message: 'Slot ID, name, and email are required' });
    }
    
    const slot = await BookingSlot.findById(slotId);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    if (!slot.isAvailable) return res.status(400).json({ message: 'Slot is already booked' });

    slot.isAvailable = false;
    slot.status = 'pending';
    slot.clientName = clientName;
    slot.clientEmail = clientEmail;
    slot.clientPhone = clientPhone;
    slot.notes = notes;
    await slot.save();
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('bookings').emit('bookingCreated', slot);
      console.log('Socket event emitted: bookingCreated', { id: slot._id });
    }
    
    res.json({ message: 'Slot booked successfully', slot });
  } catch (error) {
    console.error('Book slot error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Create booking slots (admin)
router.post('/slots', protect, async (req, res) => {
  try {
    const { date, startTime, count } = req.body;
    const slots = [];
    let currentHour = parseInt(startTime.split(':')[0]);

    for (let i = 0; i < (count || 1); i++) {
      const startHour = currentHour + i;
      const endHour = startHour + 1;
      if (startHour >= 24) break;

      const slot = await BookingSlot.create({
        date: new Date(date),
        startTime: `${startHour.toString().padStart(2, '0')}:00`,
        endTime: `${endHour.toString().padStart(2, '0')}:00`,
        isAvailable: true,
        status: 'available'
      });
      slots.push(slot);
    }
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('bookings').emit('slotsCreated', slots);
      console.log('Socket event emitted: slotsCreated', { count: slots.length });
    }
    
    res.status(201).json(slots);
  } catch (error) {
    console.error('Create slots error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Update slot status (admin)
router.put('/:id', protect, async (req, res) => {
  try {
    const { status, clientName, clientEmail, clientPhone, notes } = req.body;
    
    const slot = await BookingSlot.findById(req.params.id);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    
    if (status) {
      slot.status = status;
      if (status === 'available') {
        slot.isAvailable = true;
        slot.clientName = undefined;
        slot.clientEmail = undefined;
        slot.clientPhone = undefined;
        slot.notes = undefined;
      } else if (status === 'confirmed') {
        slot.isAvailable = false;
      }
    }
    if (clientName) slot.clientName = clientName;
    if (clientEmail) slot.clientEmail = clientEmail;
    if (clientPhone) slot.clientPhone = clientPhone;
    if (notes) slot.notes = notes;
    
    await slot.save();
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('bookings').emit('bookingUpdated', slot);
      console.log('Socket event emitted: bookingUpdated', { id: slot._id });
    }
    
    res.json(slot);
  } catch (error) {
    console.error('Update slot error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Delete slot (admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const slot = await BookingSlot.findByIdAndDelete(req.params.id);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('bookings').emit('bookingDeleted', { _id: req.params.id });
      console.log('Socket event emitted: bookingDeleted', { id: req.params.id });
    }
    
    res.json({ message: 'Slot deleted successfully' });
  } catch (error) {
    console.error('Delete slot error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get booking statistics (admin)
router.get('/stats/overview', protect, async (req, res) => {
  try {
    const total = await BookingSlot.countDocuments();
    const available = await BookingSlot.countDocuments({ isAvailable: true });
    const booked = await BookingSlot.countDocuments({ isAvailable: false });
    const pending = await BookingSlot.countDocuments({ status: 'pending' });
    const confirmed = await BookingSlot.countDocuments({ status: 'confirmed' });
    
    res.json({ total, available, booked, pending, confirmed });
  } catch (error) {
    console.error('Get booking stats error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;