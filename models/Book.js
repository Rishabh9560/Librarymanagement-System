const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, required: false },
  description: { type: String, default: '' },
  coverImage: { type: String, default: '' },
  quantity: { type: Number, required: true, default: 1, min: 0 },
  borrowedCount: { type: Number, default: 0 } // NEW: number of copies currently borrowed
});

module.exports = mongoose.model("Book", bookSchema);
