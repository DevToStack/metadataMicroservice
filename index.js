require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(cors());
app.use(express.static('public'));

// --- Multer Setup (in-memory storage) ---
const upload = multer({ storage: multer.memoryStorage() });

// --- Routes ---

// Root test page (optional)
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

// 2. POST /api/fileanalyse → Handle file upload
app.post("/api/fileanalyse", upload.single("upfile"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  res.json({
    name: req.file.originalname,
    type: req.file.mimetype,
    size: req.file.size
  });
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
