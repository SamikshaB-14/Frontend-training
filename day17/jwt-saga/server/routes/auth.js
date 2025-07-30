const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const router = express.Router();
const SECRET = process.env.JWT_SECRET;

// Fake user DB
let users = [
  { id: 1, username: "test", passwordHash: bcrypt.hashSync("123456", 8) }
];

// Login route
// this will accept the post request
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);

  if (!user) return res.status(400).json({ message: "User not found" });
  if (!bcrypt.compareSync(password, user.passwordHash))
    return res.status(400).json({ message: "Invalid password" });

  // Generate JWT token
  const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

module.exports = router;
