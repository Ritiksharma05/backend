const express = require('express');
const router = express.Router();
const HeroContent = require('../models/HeroContent');
const { protect } = require('../middleware/auth');

// Get hero content
router.get('/', async (req, res) => {
  try {
    let hero = await HeroContent.findOne();
    if (!hero) {
      hero = await HeroContent.create({});
    }
    res.json(hero);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update hero content (admin)
router.put('/', protect, async (req, res) => {
  try {
    req.body.updatedAt = Date.now();
    let hero = await HeroContent.findOne();
    if (!hero) {
      hero = await HeroContent.create(req.body);
    } else {
      hero = await HeroContent.findOneAndUpdate({}, req.body, { new: true });
    }
    res.json(hero);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;