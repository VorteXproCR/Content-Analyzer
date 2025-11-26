# TODO - Remake Project for Proper PDF Worker Setup and React + Vite Integration

1. Create package.json with required dependencies:
   - react, react-dom
   - vite
   - pdfjs-dist
   - tesseract.js (for OCR utils)

2. Create vite.config.js for Vite project configuration:
   - Serve public folder static assets

3. Create src/utils/pdfUtils.js:
   - Setup pdfjs-dist getDocument with worker linking to '/pdf.worker.min.js'

4. Create src/utils/ocrUtils.js:
   - Include OCR processing utility (can be from existing or basic example)

5. Create src/components/FileUploader.jsx:
   - Drag and drop and file selection uploader component

6. Create src/App.jsx:
   - Main app component handling file selection and extraction using pdfUtils and ocrUtils
   - Show loading, progress, results, errors

7. Create index.html:
   - Basic HTML file loading the React app

8. Keep public/pdf.worker.min.js as the official pdf worker script

9. Optional:
   - Create src/index.css, src/App.css for styles (or inline styles in components)

10. After all files are created:
    - Run `npm install`
    - Run `npm run dev` to start Vite server and test functionality

# Next Step:
- Create package.json file
