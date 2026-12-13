const express = require("express");

const {
  getAllNews,
  getSingleNews,
  getMyNews,
  createNews,
  updateNews,
  deleteNews,
} = require("../controllers/newsController");

const { uploadImage } = require("../controllers/uploadController");
const upload = require("../middleware/upload");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/my-news", protect, getMyNews);

router.get("/", getAllNews);
router.get("/:id", getSingleNews);

// Protected routes
router.post("/", protect, createNews);
router.put("/:id", protect, updateNews);
router.delete("/:id", protect, deleteNews);

// Image upload (Cloudinary) — returns the URL to store as the news `image`.
router.post(
  "/upload",
  protect,
  upload.single("image"),
  (err, req, res, next) => {
    if (err) return res.status(400).json({ message: err.message });
    next();
  },
  uploadImage
);

module.exports = router;