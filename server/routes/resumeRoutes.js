const express = require("express");
const upload = require("../utils/multer");

const router = express.Router();

router.post("/upload", upload.single("resume"), (req, res) => {
  console.log(req.file);

  res.json({
    success: true,
    file: req.file,
  });
});

module.exports = router;