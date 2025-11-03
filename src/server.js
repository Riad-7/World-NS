// server.js
import express from "express";

const app = express();
const PORT = 3000;

// Static JSON data
const newsData = {
  "status": "success",
  "totalResults": 3030,
  "results": [
    {
      "article_id": "9e99909f2e122221271c448d5adc8ca4",
      "title": "‘The Last Yiddish Speaker’ asks its audience who they will be",
      "link": "https://www.twincities.com/2025/10/23/the-last-yiddish-speaker-asks-its-audience-who-they-will-be/",
      "keywords": [
        "theater news",
        "highland park",
        "st. paul",
        "theater",
        "things to do"
      ],
      "creator": null,
      "description": "The play follows a Jewish father and daughter as they hide in plain sight in a world of white nationalism, fascism and terror.",
      "content": "ONLY AVAILABLE IN PAID PLANS",
      "pubDate": "2025-10-23 22:35:33",
      "pubDateTZ": "UTC",
      "image_url": "https://www.twincities.com/wp-content/uploads/2025/10/LYS-FirstRehearsal01.jpeg?strip=all&w=1400px",
      "video_url": null,
      "source_id": "twincities",
      "source_name": "Twincities",
      "source_priority": 230785,
      "source_url": "https://www.twincities.com",
      "source_icon": "https://n.bytvi.com/twincities.jpg",
      "language": "english",
      "country": ["united states of america"],
      "category": ["politics"],
      "sentiment": "ONLY AVAILABLE IN PROFESSIONAL AND CORPORATE PLANS",
      "sentiment_stats": "ONLY AVAILABLE IN PROFESSIONAL AND CORPORATE PLANS",
      "ai_tag": "ONLY AVAILABLE IN PROFESSIONAL AND CORPORATE PLANS",
      "ai_region": "ONLY AVAILABLE IN CORPORATE PLANS",
      "ai_org": "ONLY AVAILABLE IN CORPORATE PLANS",
      "ai_summary": "ONLY AVAILABLE IN PAID PLANS",
      "ai_content": "ONLY AVAILABLE IN PROFESSIONAL AND CORPORATE PLANS",
      "duplicate": false
    },
    // ... (copy all other articles here)
  ],
  "nextPage": "1761257760568767582"
};

// Define endpoint
app.get("/news", (req, res) => {
  res.json(newsData);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
