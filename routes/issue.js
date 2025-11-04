


// module.exports = router;
const express = require("express");
const router = express.Router();
const Issue = require("../models/Issue");
const Book = require("../models/Book");
const auth = require("../middleware/auth");



// Student: Borrow a book

router.get("/:bookId/borrow", auth, async (req, res) => {
  if (req.user.role !== "student") return res.send("Access Denied");

  const book = await Book.findById(req.params.bookId);
  if (!book) return res.send("Book not found");

  const availableCopies = book.quantity - (book.borrowedCount || 0);
  if (availableCopies <= 0) return res.send("Book not available");

  // Create issue record
  await Issue.create({
    user: req.user.id,
    book: book._id,
    issueDate: new Date(),
    returnDate: null,
    returnRequested: false
  });

  // Increment borrowed count
  book.borrowedCount = (book.borrowedCount || 0) + 1;
  await book.save();

  res.redirect("/issue"); // redirect to My Borrowed Books
});



// Student: Return a book

router.get("/:issueId/return", auth, async (req, res) => {
  const issue = await Issue.findById(req.params.issueId).populate("book");
  if (!issue) return res.send("Issue record not found");
  if (issue.user.toString() !== req.user.id) return res.send("Access Denied");

  issue.returnDate = new Date();
  await issue.save();

  // Decrement borrowed count
  const book = await Book.findById(issue.book._id);
  book.borrowedCount = Math.max(0, (book.borrowedCount || 0) - 1);
  await book.save();

  res.redirect("/issue"); 
});



// Student: My Borrowed Books

router.get("/", auth, async (req, res) => {
  if (req.user.role !== "student") return res.send("Access Denied");

  const issues = await Issue.find({ user: req.user.id, returnDate: null }).populate("book");
  res.render("issues/list", { issues, user: req.user });
});


// Admin: View all issued books

router.get("/all", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.send("Access Denied");

  const issues = await Issue.find().populate("book").populate("user");
  const today = new Date();

  issues.forEach(issue => {
    if (!issue.returnDate) {
      const diffDays = Math.floor((today - issue.issueDate) / (1000 * 60 * 60 * 24));
      issue.isOverdue = diffDays > 7; // overdue after 7 days
      issue.daysBorrowed = diffDays;
    }
  });

  res.render("issues/adminList", { issues, user: req.user });
});




router.get("/overdue", auth, async (req, res) => {
  try {
    // Only admin can access
    if (req.user.role !== "admin") {
      return res.status(403).send("Access Denied");
    }

    const today = new Date();

    // Fetch all unreturned issues
    const issues = await Issue.find({ returnDate: null })
      .populate("book")
      .populate("user");

    // Calculate days borrowed and mark overdue after 5 days
    issues.forEach(issue => {
      const diffDays = Math.floor((today - issue.issueDate) / (1000 * 60 * 60 * 24));
      issue.daysBorrowed = diffDays;
      issue.isOverdue = diffDays > 5; // Overdue if borrowed more than 5 days
    });

    // Keep only overdue issues
    const overdueIssues = issues.filter(issue => issue.isOverdue);

    res.render("issues/overdue", { issues: overdueIssues, user: req.user });
  } catch (err) {
    console.error("Error fetching overdue issues:", err);
    res.status(500).send("Server Error");
  }
});





// Student: Request return

router.get("/:issueId/request-return", auth, async (req, res) => {
  if (req.user.role !== "student") return res.send("Access Denied");

  const issue = await Issue.findById(req.params.issueId);
  if (!issue) return res.send("Issue record not found");
  if (issue.user.toString() !== req.user.id) return res.send("Access Denied");

  issue.returnRequested = true;
  await issue.save();

  res.redirect("/issue"); 
});



// Admin: Confirm return

router.get("/:issueId/confirm-return", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.send("Access Denied");

  const issue = await Issue.findById(req.params.issueId).populate("book");
  if (!issue) return res.send("Issue record not found");
  if (!issue.returnRequested) return res.send("No return request from student");

  issue.returnDate = new Date();
  issue.returnRequested = false;
  await issue.save();

  // Decrement borrowed count
  const book = await Book.findById(issue.book._id);
  book.borrowedCount = Math.max(0, (book.borrowedCount || 0) - 1);
  await book.save();

  res.redirect("/issue/all");
});



// Admin: Cleanup orphan issues

router.post("/fix-orphans", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.send("Access Denied");

  const issues = await Issue.find().populate("user");
  let fixedBooks = 0, deletedIssues = 0;

  for (let issue of issues) {
    if (!issue.user) { 
      await Book.findByIdAndUpdate(issue.book, { 
        $inc: { borrowedCount: -1 } 
      });
      await Issue.findByIdAndDelete(issue._id);
      fixedBooks++;
      deletedIssues++;
    }
  }

  res.send(
    `✅ Cleanup Done! ${deletedIssues} orphan issues deleted, ${fixedBooks} books restored.`
  );
});


// Student/Admin: Browse books

router.get("/browse", auth, async (req, res) => {
  try {
    const books = await Book.find();
    const availableBooks = books.filter(
      b => (b.quantity - (b.borrowedCount || 0)) > 0
    );
    res.render("books/browse", { books: availableBooks, user: req.user });
  } catch (err) {
    console.log(err);
    res.send("Something went wrong");
  }
});


module.exports = router;




