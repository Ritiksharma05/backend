const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const { protect, generateToken } = require('../middleware/auth');

// Login with detailed debugging
router.post('/login', async (req, res) => {
  console.log('\n=== LOGIN ATTEMPT ===');
  console.log('Request body:', req.body);
  
  try {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      console.log('ERROR: Missing email or password');
      return res.status(400).json({ message: 'Email and password are required' });
    }
    
    console.log('Looking for admin with email:', email);
    
    // Find admin by email
    const admin = await Admin.findOne({ email });
    
    if (!admin) {
      console.log('ERROR: No admin found with email:', email);
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    console.log('Admin found:', {
      id: admin._id,
      email: admin.email,
      username: admin.username,
      passwordHash: admin.password
    });
    
    // Compare passwords
    console.log('\n--- Password Comparison ---');
    console.log('Input password:', password);
    console.log('Stored hash:', admin.password);
    
    const isMatch = await bcrypt.compare(password, admin.password);
    console.log('bcrypt.compare result:', isMatch);
    
    // Also test using the model method
    const isMatchMethod = await admin.matchPassword(password);
    console.log('admin.matchPassword result:', isMatchMethod);
    
    if (!isMatch) {
      console.log('ERROR: Password does not match');
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    // Generate JWT token
    const token = generateToken(admin._id);
    console.log('\n✅ Login successful!');
    console.log('Token generated:', token.substring(0, 20) + '...');
    
    res.json({
      _id: admin._id,
      username: admin.username,
      email: admin.email,
      token: token
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Register admin
router.post('/register', async (req, res) => {
  console.log('\n=== REGISTER ATTEMPT ===');
  console.log('Request body:', req.body);
  
  try {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    
    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      console.log('Admin already exists:', email);
      return res.status(400).json({ message: 'Admin already exists' });
    }
    
    const admin = await Admin.create({ username, email, password });
    console.log('Admin created:', {
      id: admin._id,
      email: admin.email,
      passwordHash: admin.password
    });
    
    res.status(201).json({
      _id: admin._id,
      username: admin.username,
      email: admin.email,
      token: generateToken(admin._id)
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Get admin profile
router.get('/profile', protect, async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin._id).select('-password');
    res.json(admin);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Reset admin password (for debugging)
router.post('/reset-password', async (req, res) => {
  console.log('\n=== PASSWORD RESET ===');
  
  try {
    // Delete all admins
    await Admin.deleteMany({});
    console.log('Deleted all admins');
    
    // Create new admin with hashed password
    const admin = await Admin.create({
      username: 'admin',
      email: 'admin@piksora.com',
      password: 'admin123'
    });
    
    console.log('New admin created:', {
      email: admin.email,
      passwordHash: admin.password
    });
    
    // Verify password works
    const isMatch = await admin.matchPassword('admin123');
    console.log('Password verification:', isMatch);
    
    res.json({
      message: 'Admin password reset successfully',
      email: 'admin@piksora.com',
      password: 'admin123',
      passwordHash: admin.password,
      verification: isMatch
    });
  } catch (error) {
    console.error('Reset error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;