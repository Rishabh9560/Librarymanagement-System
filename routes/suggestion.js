const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const BookSuggestion = require('../models/BookSuggestion');
const User = require('../models/User');
const mongoose = require('mongoose'); 

// JWT Authentication Middleware (matching your auth system)
const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.redirect('/login');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.redirect('/login');
    }

    req.user = user;
    req.userId = user._id;
    next();
  } catch (err) {
    console.error('Authentication error:', err);
    res.redirect('/login');
  }
};

// Admin check middleware
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).send('Access denied - Admin only');
  }
};

// Main route - handles both user and admin views
router.get('/', isAuthenticated, async (req, res) => {
  try {
    let suggestions;
    
    // If admin, show all suggestions
    if (req.user.role === 'admin') {
      suggestions = await BookSuggestion.find()
        .populate('userId', 'name email')
        .sort({ 
          status: 1, // pending first
          createdAt: -1 
        })
        .lean();
      
      suggestions = suggestions.map(suggestion => ({
        ...suggestion,
        user_name: suggestion.userId ? suggestion.userId.name : 'Unknown User',
        id: suggestion._id.toString()
      }));
    } else {
      // Regular user - show only their suggestions
      suggestions = await BookSuggestion.find({ userId: req.userId })
        .sort({ createdAt: -1 })
        .lean();
    }
    
    res.render('suggestions', {
      user: req.user,
      suggestions: suggestions,
      message: req.query.success ? 'Suggestion submitted successfully!' : undefined,
      messageType: req.query.success ? 'success' : undefined
    });
  } catch (err) {
    console.error('Error in suggestions route:', err);
    res.status(500).send('Database error: ' + err.message);
  }
});

// Submit suggestion
router.post('/submit', isAuthenticated, async (req, res) => {
  try {
    const { book_name, author, category, description, reason } = req.body;
    
    const newSuggestion = new BookSuggestion({
      userId: req.userId,
      bookName: book_name,
      author: author,
      category: category,
      description: description,
      reason: reason
    });
    
    await newSuggestion.save();
    res.redirect('/suggestions?success=true');
  } catch (err) {
    console.error('Error submitting suggestion:', err);
    
    // Try to get user's suggestions even on error
    const suggestions = await BookSuggestion.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .lean();
    
    res.render('suggestions', {
      user: req.user,
      message: 'Error submitting suggestion',
      messageType: 'error',
      suggestions: suggestions
    });
  }
});

// Update suggestion status (admin only)

router.post('/update', isAuthenticated, isAdmin, async (req, res) => {
  try {
    const { id: suggestionId, status, admin_notes } = req.body;  
    
    
    if (!mongoose.Types.ObjectId.isValid(suggestionId)) {
      return res.status(400).json({ success: false, error: 'Invalid suggestion ID' });
    }
    
    // Perform the update
    const updatedSuggestion = await BookSuggestion.findByIdAndUpdate(
      suggestionId,
      {
        status: status,
        adminNotes: admin_notes || ''  
      },
      { 
        new: true,
        runValidators: true
      }
    );
    
    if (!updatedSuggestion) {
      return res.status(404).json({ success: false, error: 'Suggestion not found' });
    }
    
    res.json({ success: true, message: 'Suggestion updated successfully' });
  } catch (err) {
    console.error('Error updating suggestion:', err);  // Log for server debugging
    res.status(500).json({ success: false, error: err.message || 'Update failed' });
  }
});

module.exports = router;