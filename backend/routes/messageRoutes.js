const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { protect } = require('../middleware/auth');

// Get all messages (admin only)
router.get('/', protect, async (req, res) => {
  try {
    const { status, limit = 50, page = 1 } = req.query;
    const query = status ? { status } : {};
    
    const messages = await Message.find(query)
      .sort('-createdAt')
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));
    
    const total = await Message.countDocuments(query);
    
    res.json({
      messages,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get single message (admin only)
router.get('/:id', protect, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    
    // Mark as read if unread
    if (message.status === 'unread') {
      message.status = 'read';
      await message.save();
    }
    
    res.json(message);
  } catch (error) {
    console.error('Get message error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Create new message (public)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }
    
    const newMessage = await Message.create({
      name,
      email,
      phone,
      subject,
      message
    });
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('messages').emit('messageReceived', newMessage);
      console.log('Socket event emitted: messageReceived', { id: newMessage._id });
    }
    
    res.status(201).json(newMessage);
  } catch (error) {
    console.error('Create message error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Update message status (admin only)
router.put('/:id', protect, async (req, res) => {
  try {
    const { status, reply, isStarred } = req.body;
    
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    
    if (status) message.status = status;
    if (isStarred !== undefined) message.isStarred = isStarred;
    if (reply) {
      message.reply = reply;
      message.repliedAt = new Date();
      message.repliedBy = req.admin._id;
      message.status = 'replied';
    }
    
    await message.save();
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('messages').emit('messageUpdated', message);
      console.log('Socket event emitted: messageUpdated', { id: message._id });
    }
    
    res.json(message);
  } catch (error) {
    console.error('Update message error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Delete message (admin only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.to('messages').emit('messageDeleted', { _id: req.params.id });
      console.log('Socket event emitted: messageDeleted', { id: req.params.id });
    }
    
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get message statistics (admin only)
router.get('/stats/overview', protect, async (req, res) => {
  try {
    const total = await Message.countDocuments();
    const unread = await Message.countDocuments({ status: 'unread' });
    const read = await Message.countDocuments({ status: 'read' });
    const replied = await Message.countDocuments({ status: 'replied' });
    
    res.json({ total, unread, read, replied });
  } catch (error) {
    console.error('Get message stats error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;