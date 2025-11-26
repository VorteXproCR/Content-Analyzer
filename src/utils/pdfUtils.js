import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";

// IMPORTANT: Import worker from pdfjs package
import workerSrc from "pdfjs-dist/build/pdf.worker.min.js";

// Register worker (correct way for bundlers like Vite/React/Next)
pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

export async function extractTextFromPDF(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = "";

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent().catch(() => ({ items: [] }));

    const text = content.items.map(item => item.str).join(" ");
    fullText += text + "\n\n";
  }

  return fullText;
}

// import { getDocument } from 'pdfjs-dist';

// const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.js'); // legacy build for compatibility

// // Specify workerSrc to the public path of pdf.worker.min.js
// pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

// export async function extractTextFromPDF(file) {
//   const arrayBuffer = await file.arrayBuffer();
//   const loadingTask = getDocument({ data: arrayBuffer });
//   const pdf = await loadingTask.promise;
//   let fullText = '';

//   for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
//     const page = await pdf.getPage(pageNum);
//     const content = await page.getTextContent();
//     const pageText = content.items.map(item => item.str).join(' ');
//     fullText += pageText + '\\n\\n';
//   }
//   return fullText;
// }
