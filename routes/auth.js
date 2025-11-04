const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

router.get("/signup", (req, res) => res.render("auth/signup"));

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, phone, gender } = req.body;

    // Hash the password
    const hash = await bcrypt.hash(password, 10);

    // Save user with gender
    await User.create({ name, email, password: hash, phone, gender });

    res.redirect("/login");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});


router.get("/login", (req, res) => res.render("auth/login"));
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.send("User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.send("Invalid credentials");

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
  res.cookie("token", token).redirect("/dashboard");
});

router.get("/logout", (req, res) => {
  res.clearCookie("token").redirect("/login");
});

module.exports = router;
