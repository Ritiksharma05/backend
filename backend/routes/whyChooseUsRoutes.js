const express = require('express');
const router = express.Router();
const WhyChooseUs = require('../models/WhyChooseUs');
const { protect } = require('../middleware/auth');

// Get why choose us content
router.get('/', async (req, res) => {
  try {
    let content = await WhyChooseUs.findOne();
    if (!content) {
      content = await WhyChooseUs.create({});
    }
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update why choose us content (admin)
router.put('/', protect, async (req, res) => {
  try {
    req.body.updatedAt = Date.now();
    let content = await WhyChooseUs.findOne();
    if (!content) {
      content = await WhyChooseUs.create(req.body);
    } else {
      content = await WhyChooseUs.findOneAndUpdate({}, req.body, { new: true });
    }
    res.json(content);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;