

// module.exports = router;
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Book = require("../models/Book");
const User = require("../models/User");
const Issue = require("../models/Issue");

// Dashboard route with corrected total books calculation
router.get("/", auth, async (req, res) => {
  try {
    // === START: Corrected Calculation for Total Books ===
    const totalBooksResult = await Book.aggregate([
      {
        $group: {
          _id: null,
          totalQuantity: { $sum: "$quantity" }
        }
      }
    ]);
    const totalBooks = totalBooksResult.length > 0 ? totalBooksResult[0].totalQuantity : 0;
    // === END: Corrected Calculation ===

    // The rest of your statistics remain the same
    const totalMembers = await User.countDocuments({ role: "student" });
    const totalBorrowed = await Issue.countDocuments({ returnDate: null });

    // Calculate overdue books (more than 7 days)
    const today = new Date();
    const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const overdueCount = await Issue.countDocuments({
      returnDate: null,
      issueDate: { $lt: sevenDaysAgo }
    });

    // Get recent transactions (last 10)
    const recentTransactions = await Issue.find()
      .populate("book")
      .populate("user")
      .sort({ issueDate: -1 })
      .limit(10);

    // Format transactions for display
    const formattedTransactions = recentTransactions.map(issue => {
      return {
        date: issue.returnDate || issue.issueDate,
        bookTitle: issue.book ? issue.book.title : "Unknown Book",
        memberName: issue.user ? issue.user.name : "Unknown User",
        status: issue.returnDate ? "Returned" : "Borrowed"
      };
    });

    // Render dashboard with the CORRECT totalBooks value
    res.render("dashboard", {
      user: req.user,
      stats: {
        totalBooks, // This now holds the sum of all quantities
        totalMembers,
        totalBorrowed,
        overdueCount
      },
      transactions: formattedTransactions
    });

  } catch (err) {
    console.error("Dashboard Error:", err);
    res.status(500).send("Error loading dashboard");
  }
});

module.exports = router;
