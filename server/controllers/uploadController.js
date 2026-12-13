const { configured, uploadBuffer } = require("../config/cloudinary");

// POST /api/news/upload — protected, single image file ("image" field).
// Stores the file on Cloudinary and returns the URL to save as the news `image`.
const uploadImage = async (req, res) => {
  try {
    if (!configured) {
      return res.status(500).json({
        message: "Image upload is not configured on the server.",
      });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No image file provided." });
    }

    const result = await uploadBuffer(req.file.buffer, "newsroom");

    res.status(200).json({
      url: result.secure_url,
      public_id: result.public_id,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to upload image",
      error: error.message,
    });
  }
};

module.exports = { uploadImage };
