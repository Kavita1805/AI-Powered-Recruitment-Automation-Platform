const express = require("express");
const upload = require("../utils/multer");

const router = express.Router();
const resumes = require("../db/resumeStore");

router.post("/upload", upload.array("resumes", 20), (req, res) => {
  const uploadedFiles = req.files.map((file, index) => {
    const resumeData = {
      id: String(Date.now() + index),
      filename: file.filename,
      originalname: file.originalname,
      path: file.path,
      fileUrl: `http://localhost:5000/uploads/${file.filename}`,
      status: "Verification Pending",
      name: "Unknown",
      email: "",
      phone: "",
      skills: [],
      education: "",
      experience: "",
    };

    resumes.push(resumeData);
    return resumeData;
  });

  res.json({
    success: true,
    resumes: uploadedFiles,
  });
});

router.get("/", (req, res) => {
  res.json(resumes);
});

router.get("/:id", (req, res) => {
  const resume = resumes.find((r) => r.id === req.params.id);

  if (!resume) {
    return res.status(404).json({
      message: "Resume not found",
    });
  }

  res.json(resume);
});

module.exports = router;