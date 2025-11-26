# Social Media Content Analyzer

## Project Overview
This React application allows users to upload PDF and image files (such as scanned documents) for text extraction and analysis. The app supports drag-and-drop and file picker interfaces for easy uploads.

## Features
- Document Upload with drag-and-drop and file picker
- Text Extraction from PDFs while maintaining formatting using pdfjs-dist
- OCR (Optical Character Recognition) on image files using Tesseract.js
- Basic error handling and loading states for better user experience

## Technical Approach
- Implemented file upload UI with React hooks and event handlers
- Used pdfjs-dist to parse PDF files and extract text content
- Incorporated Tesseract.js for client-side OCR on image files, including progress feedback
- Implemented comprehensive async processing with proper error handling and state updates
- Styled components simply for focus on functionality and clarity

## Setup and Running
1. Clone the repository.
2. Navigate to the `Unthinkable2` folder.
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the development server.
5. Open the displayed local URL (e.g., http://localhost:5173) to use the app.

## Future Improvements
- Incorporate analysis to provide engagement improvement suggestions based on extracted content.
- Enhance PDF text formatting retention further.
- Add support for more file types.
- Integrate backend AI/ML services per needs.
