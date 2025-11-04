const express = require("express");
const Book = require("../models/Book");
const auth = require("../middleware/auth");
const router = express.Router();
const path = require("path");
const multer = require("multer");
const fs = require("fs"); 
const uploadDir = 'public/uploads/covers/';

// List books
router.get("/", auth, async (req, res) => {
  const books = await Book.find();
  res.render("books/list", { books, user: req.user });
});

// Add book (Admin only)
router.get("/add", auth, (req, res) => {
  if (req.user.role !== "admin") return res.send("Access Denied");
  res.render("books/add");
});


const storage = multer.memoryStorage();

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // Limit to 5MB
  },
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});





// GET Edit book form
router.get("/:id/edit", auth, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).send("Access Denied");
  }
  
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).send("Book not found");
    }
    res.render("books/edit", { book, user: req.user });
  } catch (err) {
    console.error("Error fetching book:", err);
    res.status(500).send("Error fetching book");
  }
});

// POST Edit book (Update with image upload)
router.post("/:id/edit", auth, upload.single('coverImage'), async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).send("Access Denied");
  }

  try {
    const { title, author, category, description, quantity } = req.body;
    const available = req.body.available ? true : false;

    // Find the existing book
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).send("Book not found");
    }

    // Update fields
    book.title = title;
    book.author = author;
    book.category = category;
    book.description = description || '';
    book.quantity = quantity || 1;
    book.available = available;

    // Update cover image only if a new file is uploaded
    if (req.file) {
      const base64Image = req.file.buffer.toString('base64');
      book.coverImage = `data:${req.file.mimetype};base64,${base64Image}`;
    }
    // If no new file uploaded, keep existing coverImage

    await book.save();
    res.redirect("/books");
  } catch (err) {
    console.error("Error updating book:", err);
    res.status(500).send("Error updating book");
  }               
});

// Delete book (Admin only)
router.post("/:id/delete", auth, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).send("Access Denied");
  }
  
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).send("Book not found");
    }
    res.redirect("/books");
  } catch (err) {
    console.error("Error deleting book:", err);
    res.status(500).send("Error while deleting book");
  }
});





router.post("/toggle/:id", auth, async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).send("Access Denied");
    }

    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).send("Book not found");

    // Toggle the available boolean field
    book.available = !book.available;
    
    // If marking as unavailable, you might want to set quantity to 0
    // or just use the boolean flag
    await book.save();

    res.redirect("/books/manage");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});


// Search books (students)
router.get("/search", auth, async (req, res) => {
  if (req.user.role !== "student") return res.send("Access Denied");

  const query = req.query.q || "";
  const books = await Book.find({
    $or: [
      { title: { $regex: query, $options: "i" } },
      { author: { $regex: query, $options: "i" } },
      { category: { $regex: query, $options: "i" } },
    ],
  });

  res.render("books/search", { books, query });
});
// My Borrowed Books page
router.get("/mybooks", auth, async (req, res) => {
  try {
    const books = await Book.find({ borrowedBy: req.user._id });
    res.render("books/mybooks", { books, user: req.user });
  } catch (err) {
    console.log(err);
    res.send("Something went wrong");
  }
});

// Admin view - all books with availability
router.get("/manage", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.send("Access Denied");

  try {
    const books = await Book.find();
    res.render("books/manage", { books, user: req.user });
  } catch (err) {
    console.log(err);
    res.send("Something went wrong");
  }
});
// Admin: Check all books availability
router.get("/availability", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.send("Access Denied");

  const books = await Book.find();
  res.render("books/availability", { books, user: req.user });
});
    






module.exports = router;
