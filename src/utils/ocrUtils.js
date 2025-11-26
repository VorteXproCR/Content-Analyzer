import { createWorker } from "tesseract.js";

export async function extractTextFromImage(file, setProgress) {
  const worker = await createWorker({
    logger: (m) => {
      if (m.progress && setProgress) {
        setProgress(m.progress);
      }
    },
  });

  try {
    await worker.loadLanguage("eng");
    await worker.initialize("eng");

    const {
      data: { text },
    } = await worker.recognize(file);

    await worker.terminate();
    return text;
  } catch (err) {
    await worker.terminate();
    throw err;
  }
}

// import Tesseract from 'tesseract.js';

// export async function extractTextFromImage(file, setProgress) {
//   return new Promise((resolve, reject) => {
//     const worker = Tesseract.createWorker({
//       logger: m => {
//         if (m.status === 'recognizing text' && m.progress) {
//           setProgress && setProgress(m.progress);
//         }
//       }
//     });

//     (async () => {
//       await worker.load();
//       await worker.loadLanguage('eng');
//       await worker.initialize('eng');
//       const {
//         data: { text }
//       } = await worker.recognize(file);
//       await worker.terminate();
//       resolve(text);
//     })().catch(reject);
//   });
// }
