const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Portfolio = require('../models/Portfolio');
const { protect } = require('../middleware/auth');

// Multer config
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function(req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'));
  }
});

const fileFilter = (req, file, cb) => {
  const filetypes = /jpeg|jpg|png|gif|webp/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);
  if (mimetype && extname) return cb(null, true);
  cb(new Error('Images only!'));
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 5000000 } });

// Get all active portfolio items
router.get('/', async (req, res) => {
  try {
    const { category, featured } = req.query;
    let query = { isActive: true };
    if (category) query.category = category;
    if (featured) query.featured = true;
    const portfolios = await Portfolio.find(query).sort('-createdAt');
    res.json(portfolios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all portfolio items (admin)
router.get('/all', protect, async (req, res) => {
  try {
    const portfolios = await Portfolio.find().sort('-createdAt');
    res.json(portfolios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single portfolio
router.get('/:id', async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Upload image
router.post('/upload', protect, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  res.json({ imageUrl: `/uploads/${req.file.filename}` });
});

// Create portfolio (admin)
router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    const data = req.body;
    if (req.file) data.image = `/uploads/${req.file.filename}`;
    if (typeof data.results === 'string') data.results = JSON.parse(data.results);
    if (typeof data.technologies === 'string') data.technologies = JSON.parse(data.technologies);
    const portfolio = await Portfolio.create(data);
    res.status(201).json(portfolio);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update portfolio (admin)
router.put('/:id', protect, upload.single('image'), async (req, res) => {
  try {
    const data = req.body;
    data.updatedAt = Date.now();
    if (req.file) data.image = `/uploads/${req.file.filename}`;
    if (typeof data.results === 'string') data.results = JSON.parse(data.results);
    if (typeof data.technologies === 'string') data.technologies = JSON.parse(data.technologies);
    const portfolio = await Portfolio.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(portfolio);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete portfolio (admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const portfolio = await Portfolio.findByIdAndDelete(req.params.id);
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json({ message: 'Portfolio deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;