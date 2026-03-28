const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const { protect } = require('../middleware/auth');

// Get all active services
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const query = { isActive: true };
    if (category) query.category = category;
    
    const services = await Service.find(query).sort('order');
    res.json(services);
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get all services (admin)
router.get('/all', protect, async (req, res) => {
  try {
    const services = await Service.find().sort('order');
    res.json(services);
  } catch (error) {
    console.error('Get all services error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get single service
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Create service (admin)
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, icon, features, priceInINR, priceDisplay, category, order, isActive } = req.body;
    
    const service = await Service.create({
      title,
      description,
      icon,
      features,
      priceInINR,
      priceDisplay,
      category,
      order,
      isActive
    });
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('services').emit('serviceCreated', service);
      console.log('Socket event emitted: serviceCreated', { id: service._id });
    }
    
    res.status(201).json(service);
  } catch (error) {
    console.error('Create service error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Update service (admin)
router.put('/:id', protect, async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    
    const { title, description, icon, features, priceInINR, priceDisplay, category, order, isActive } = req.body;
    
    if (title !== undefined) service.title = title;
    if (description !== undefined) service.description = description;
    if (icon !== undefined) service.icon = icon;
    if (features !== undefined) service.features = features;
    if (priceInINR !== undefined) service.priceInINR = priceInINR;
    if (priceDisplay !== undefined) service.priceDisplay = priceDisplay;
    if (category !== undefined) service.category = category;
    if (order !== undefined) service.order = order;
    if (isActive !== undefined) service.isActive = isActive;
    
    await service.save();
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('services').emit('serviceUpdated', service);
      console.log('Socket event emitted: serviceUpdated', { id: service._id });
    }
    
    res.json(service);
  } catch (error) {
    console.error('Update service error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Delete service (admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('services').emit('serviceDeleted', { _id: req.params.id });
      console.log('Socket event emitted: serviceDeleted', { id: req.params.id });
    }
    
    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get service categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Service.distinct('category', { isActive: true });
    res.json(categories);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;