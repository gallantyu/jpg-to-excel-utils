/**
 * Validates if an image file is suitable for table extraction.
 * 
 * @param {Object} file - The file object (usually from an input element)
 * @param {Object} options - Validation options
 * @param {number} [options.maxSizeMB=10] - Maximum allowed size in MB
 * @returns {Object} result - { valid: boolean, message: string }
 */
function validateImageForExcel(file, options = {}) {
  const maxSizeMB = options.maxSizeMB || 10;
  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];

  if (!file) {
    return { valid: false, message: 'No file provided.' };
  }

  // Handle case where file might be a mock object without type/size in some contexts
  if (file.type && !validTypes.includes(file.type)) {
    return { valid: false, message: 'Invalid file type. Please upload a JPG, PNG, or WebP image.' };
  }

  if (file.size && file.size > maxSizeMB * 1024 * 1024) {
    return { valid: false, message: `File is too large. Maximum size is ${maxSizeMB}MB.` };
  }

  return { valid: true, message: 'Image is valid for processing.' };
}

module.exports = {
  validateImageForExcel
};
