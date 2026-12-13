import api from "./api";

// Uploads one image file to the server, which stores it on Cloudinary.
// Returns the public URL to save as the news `image`.
export async function uploadImage(file) {
  const formData = new FormData();
  formData.append("image", file);
  const response = await api.post("/news/upload", formData);
  return response.data.url;
}

export default uploadImage;
