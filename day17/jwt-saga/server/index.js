require("dotenv").config();
const express = require("express");
const cors = require("cors"); // cors is used here so to let our frontend can talk to our backend

const app = express();
app.use(cors()); // enable cors for frontend
app.use(express.json()); // this will parse json request bodies

// here we are importing routes
const authRoutes = require("./routes/auth");
const postRoutes = require("./routes/posts");

// mounting route under /api 
app.use("/api", authRoutes);
app.use("/api", postRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
