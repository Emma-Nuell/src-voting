/**
 * Convert a string to a URL-friendly slug
 * e.g. "Man of the Year" → "man-of-the-year"
 */
const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")       // Replace spaces with hyphens
    .replace(/[^\w\-]+/g, "")   // Remove non-word chars (except hyphens)
    .replace(/\-\-+/g, "-")     // Replace multiple hyphens with single
    .replace(/^-+/, "")         // Trim hyphens from start
    .replace(/-+$/, "");        // Trim hyphens from end
};

export default slugify;
