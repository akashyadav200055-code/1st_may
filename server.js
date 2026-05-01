const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");
require("dotenv").config();

const Url = require("./models/Url");

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const BASE_URL = "http://localhost:5000";

// Create Short URL
app.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;

  try {
    let url = await Url.findOne({ originalUrl });

    if (url) {
      return res.json(url);
    }

    const shortCode = shortid.generate();
    const shortUrl = `${BASE_URL}/${shortCode}`;

    url = new Url({
      originalUrl,
      shortCode,
      shortUrl
    });

    await url.save();
    res.json(url);

  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
});

// Redirect to Original URL
app.get("/:code", async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.code });

    if (url) {
      return res.redirect(url.originalUrl);
    } else {
      return res.status(404).json("URL not found");
    }

  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));