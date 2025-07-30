const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
const SECRET = process.env.JWT_SECRET;

// Middleware to authenticate token, mean to verify jwt
const authenticate = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
};

// Protected route, only accessible with valid jwt
router.get("/posts", authenticate, (req, res) => {
  res.json([
    { id: 1, title: "Post 1", body: "Content 1" },
    { id: 2, title: "Post 2", body: "Content 2" },
  ]);
});

module.exports = router;
