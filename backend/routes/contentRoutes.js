const express = require('express');
const router = express.Router();
const Content = require('../models/Content');
const { protect } = require('../middleware/auth');

// Get all content sections
router.get('/', async (req, res) => {
  try {
    const { section } = req.query;
    const query = section ? { section } : {};
    
    const content = await Content.find({ ...query, isActive: true }).sort('section');
    res.json(content);
  } catch (error) {
    console.error('Get content error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get single content section
router.get('/:section', async (req, res) => {
  try {
    const content = await Content.findOne({ section: req.params.section, isActive: true });
    if (!content) {
      return res.status(404).json({ message: 'Content section not found' });
    }
    res.json(content);
  } catch (error) {
    console.error('Get content error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Create or update content section (admin only)
router.post('/:section', protect, async (req, res) => {
  try {
    const { title, subtitle, description, content, isActive } = req.body;
    
    let contentDoc = await Content.findOne({ section: req.params.section });
    
    if (contentDoc) {
      // Update existing
      if (title !== undefined) contentDoc.title = title;
      if (subtitle !== undefined) contentDoc.subtitle = subtitle;
      if (description !== undefined) contentDoc.description = description;
      if (content !== undefined) contentDoc.content = content;
      if (isActive !== undefined) contentDoc.isActive = isActive;
      contentDoc.updatedBy = req.admin._id;
      
      await contentDoc.save();
    } else {
      // Create new
      contentDoc = await Content.create({
        section: req.params.section,
        title,
        subtitle,
        description,
        content,
        isActive,
        updatedBy: req.admin._id
      });
    }
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('content').emit('contentUpdated', contentDoc);
      console.log('Socket event emitted: contentUpdated', { section: contentDoc.section });
    }
    
    res.json(contentDoc);
  } catch (error) {
    console.error('Update content error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Update content section (admin only)
router.put('/:section', protect, async (req, res) => {
  try {
    const { title, subtitle, description, content, isActive } = req.body;
    
    const contentDoc = await Content.findOne({ section: req.params.section });
    if (!contentDoc) {
      return res.status(404).json({ message: 'Content section not found' });
    }
    
    if (title !== undefined) contentDoc.title = title;
    if (subtitle !== undefined) contentDoc.subtitle = subtitle;
    if (description !== undefined) contentDoc.description = description;
    if (content !== undefined) contentDoc.content = content;
    if (isActive !== undefined) contentDoc.isActive = isActive;
    contentDoc.updatedBy = req.admin._id;
    
    await contentDoc.save();
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('content').emit('contentUpdated', contentDoc);
      console.log('Socket event emitted: contentUpdated', { section: contentDoc.section });
    }
    
    res.json(contentDoc);
  } catch (error) {
    console.error('Update content error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Delete content section (admin only)
router.delete('/:section', protect, async (req, res) => {
  try {
    const content = await Content.findOneAndDelete({ section: req.params.section });
    if (!content) {
      return res.status(404).json({ message: 'Content section not found' });
    }
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('content').emit('contentDeleted', { section: req.params.section });
      console.log('Socket event emitted: contentDeleted', { section: req.params.section });
    }
    
    res.json({ message: 'Content section deleted successfully' });
  } catch (error) {
    console.error('Delete content error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;