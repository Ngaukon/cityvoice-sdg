const express = require("express");
const upload = require("../middleware/uploadMiddleware.js");
const router = express.Router();

router.post("/", upload.single("media"), (req, res) => {
  res.json({
    message: "File uploaded successfully",
    filePath: `/uploads/${req.file.filename}`,
    mediaType: req.file.mimetype.startsWith("video") ? "video" : "image",
  });
});

module.exports = router;