// Optimize remote news images at render time, so already-saved URLs benefit too.
// - Unsplash: request a sized, compressed variant instead of the raw full-size photo.
// - Cloudinary: insert an auto-format + auto-quality + sized transformation.
// - Other hosts (ICC CDN, Google thumbnails, ...): returned untouched.
export function optimizeImageUrl(url, width = 800) {
  if (!url || typeof url !== "string") return url;
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "images.unsplash.com") {
      parsed.searchParams.set("auto", "format");
      parsed.searchParams.set("fit", "crop");
      parsed.searchParams.set("w", String(width));
      parsed.searchParams.set("q", "80");
      return parsed.toString();
    }
    if (parsed.hostname === "res.cloudinary.com") {
      const parts = parsed.pathname.split("/");
      const uploadIdx = parts.indexOf("upload");
      if (
        uploadIdx !== -1 &&
        !parts[uploadIdx + 1]?.startsWith("f_auto")
      ) {
        parts.splice(uploadIdx + 1, 0, `f_auto,q_auto,w_${width}`);
        parsed.pathname = parts.join("/");
        return parsed.toString();
      }
    }
  } catch {
    // Not a valid absolute URL (relative path etc.) — leave it alone.
  }
  return url;
}

export default optimizeImageUrl;
