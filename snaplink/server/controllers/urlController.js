const Url = require("../models/Url");

// Generate a random short code
const generateShortCode = () => {
  return Math.random().toString(36).substring(2, 8);
};

// Create a short URL
exports.createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({ error: "Original URL is required" });
    }

    // Check if URL already has a short code
    let url = await Url.findOne({ originalUrl });
    if (url) {
      return res.json({
        message: "Short URL already exists",
        shortCode: url.shortCode,
        shortUrl: `${process.env.BASE_URL || "http://localhost:5000"}/${url.shortCode}`,
      });
    }

    // Generate unique short code
    let shortCode;
    let exists = true;
    while (exists) {
      shortCode = generateShortCode();
      exists = await Url.findOne({ shortCode });
    }

    // Create new short URL
    url = new Url({
      originalUrl,
      shortCode,
    });

    await url.save();

    res.json({
      message: "Short URL created successfully",
      shortCode,
      shortUrl: `${process.env.BASE_URL || "http://localhost:5000"}/${shortCode}`,
      originalUrl,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Redirect to original URL
exports.redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};