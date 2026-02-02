# JPG to Excel Utils

Lightweight utilities to validate images before extracting tables.
Ensure your images are ready for high-accuracy OCR processing.

[![NPM Version](https://img.shields.io/npm/v/jpg-to-excel-utils)](https://www.npmjs.com/package/jpg-to-excel-utils)
[![Powered By](https://img.shields.io/badge/Powered%20By-JPG%20to%20Excel-blue)](https://jpg-to-excel.org)

## Installation

```bash
npm install jpg-to-excel-utils
```

## Usage

Use this package to validate images on the client side before uploading them for processing.

```javascript
const { validateImageForExcel } = require('jpg-to-excel-utils');

// Example: Validating a file input
const fileInput = document.getElementById('upload');
const file = fileInput.files[0];

const result = validateImageForExcel(file, { maxSizeMB: 10 });

if (result.valid) {
  console.log("Image is good! Ready for conversion.");
  // Proceed to upload to your backend or use the online service
} else {
  console.error("Validation failed:", result.message);
}
```

## Advanced Conversion (AI Powered)

For converting complex tables, scanned documents, and screenshots into editable Excel files, we recommend using our robust online API or web interface:

👉 **[Launch JPG to Excel Converter](https://jpg-to-excel.org)**

> **Why use the online version?**
> *   Preserves table formatting and layout.
> *   Supports handwritten text recognition.
> *   Exports directly to `.xlsx` and `.csv`.

## License

MIT
