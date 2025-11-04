// const express = require("express");
// const mongoose = require("mongoose");
// const path = require("path");
// const cookieParser = require("cookie-parser");
// const dotenv = require("dotenv");
// const multer = require("multer");
// const jwt = require("jsonwebtoken");
// const expressLayouts = require("express-ejs-layouts");
// const suggestionRoutes = require('./routes/suggestion');

// dotenv.config();
// const app = express();

// // Middleware
// app.use(express.static('public'));
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));
// app.use(expressLayouts);
// app.set("layout", "layout");
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static(path.join(__dirname, "public")));
// app.use(cookieParser());
// app.use('/suggestions', suggestionRoutes);

// // DB
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("=> MongoDB Connected"));

// // Make user available in all views
// app.use((req, res, next) => {
//   const token = req.cookies.token;
//   if (token) {
//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       res.locals.user = decoded;
//     } catch (err) {
//       res.locals.user = null;
//     }
//   } else {
//     res.locals.user = null;
//   }
//   next();
// });

// // Routes
// const authRoutes = require("./routes/auth");
// const bookRoutes = require("./routes/book");
// const issueRoutes = require("./routes/issue");
// const dashboardRoutes = require("./routes/dashboard"); // NEW

// app.use("/", authRoutes);
// app.use("/books", bookRoutes);
// app.use("/issue", issueRoutes);
// app.use("/dashboard", dashboardRoutes); // NEW

// app.get("/", (req, res) => res.render("index"));

// // Start
// app.listen(process.env.PORT, () =>
//   console.log(`=> Server running on http://localhost:${process.env.PORT}`)
// );
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const multer = require("multer");
const jwt = require("jsonwebtoken");
const expressLayouts = require("express-ejs-layouts");
const suggestionRoutes = require('./routes/suggestion'); 
dotenv.config();
const app = express();
const PORT = process.env.PORT || 2020;  
// View engine and layouts setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layout");


app.use(express.urlencoded({ extended: true }));  
app.use(express.json({ limit: '10mb' }));  
app.use(cookieParser());  
app.use(express.static(path.join(__dirname, "public")));  

// DB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/librarydb')
  .then(() => console.log("=> MongoDB Connected"))
  .catch(err => console.error("MongoDB connection error:", err));


app.use((req, res, next) => {
  const token = req.cookies.token;
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');  // Use .env JWT_SECRET
      res.locals.user = decoded;  // Sets user for EJS templates (role, name, etc.)
    } catch (err) {
      console.error('JWT verification error:', err);
      res.locals.user = null;
    }
  } else {
    res.locals.user = null;
  }
  next();
});


app.use('/suggestions', suggestionRoutes);  
// Other routes
const authRoutes = require("./routes/auth");
const bookRoutes = require("./routes/book");
const issueRoutes = require("./routes/issue");
const dashboardRoutes = require("./routes/dashboard");

app.use("/", authRoutes);
app.use("/books", bookRoutes);
app.use("/issue", issueRoutes);
app.use("/dashboard", dashboardRoutes);

// Root route
app.get("/", (req, res) => res.render("index"));

// 404 handler (optional)
app.use((req, res) => {
  res.status(404).render('404', { user: res.locals.user });  
});

// Global error handler (logs and responds to uncaught errors)
app.use((err, req, res, next) => {
  console.error('Server error:', err.stack);
  res.status(500).json({ error: 'Internal server error' });
});


app.listen(PORT, () => {
  console.log(`=> Server running on http://localhost:${PORT}`);
});
