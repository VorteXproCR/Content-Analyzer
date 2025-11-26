import React, { useState } from 'react';
import { extractTextFromPDF } from './utils/pdfUtils';
import { extractTextFromImage } from './utils/ocrUtils';
import FileUploader from './components/FileUploader';
import './App.css';

function App() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [extractedText, setExtractedText] = useState('');
  const [error, setError] = useState(null);

  const handleFilesSelected = async (selectedFiles) => {
    setError(null);
    setExtractedText('');
    setFiles(selectedFiles);
    setLoading(true);

    try {
      let combinedText = '';

      for (const file of selectedFiles) {
        let text = '';

        if (file.type === 'application/pdf') {
          text = await extractTextFromPDF(file);
          text = text || '';

          if (text.trim().length < 10) {
            text = await extractTextFromImage(file, setOcrProgress).catch(() => '');
          }
        } else if (file.type.startsWith('image/')) {
          text = await extractTextFromImage(file, setOcrProgress);
        }

        combinedText += text + '\n\n';
      }

      setExtractedText(combinedText);
    } catch (err) {
      setError(`Error: ${err.message || err}`);
    } finally {
      setLoading(false);
      setOcrProgress(0);
    }
  };

  return (
    <div className="app-container">
      <h1 className="title">Document Analyzer</h1>

      <div className="upload-box">
        <FileUploader onFilesSelected={handleFilesSelected} />
      </div>

      {loading && (
        <div className="loading">
          <span className="spinner"></span>
          Processing... {ocrProgress > 0 && <span className="progress">({(ocrProgress * 100).toFixed(0)}%)</span>}
        </div>
      )}

      {error && <div className="error-box">{error}</div>}

      {extractedText && (
        <div className="output-box">
          <h3>Extracted Text</h3>
          <pre>{extractedText}</pre>
        </div>
      )}

      {files.length > 0 && (
        <div className="file-list">
          <h4>Uploaded Files</h4>
          <ul>
            {files.map((file, index) => (
              <li key={index}>{file.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;

// import React, { useState } from 'react';
// import { extractTextFromPDF } from './utils/pdfUtils';
// import { extractTextFromImage } from './utils/ocrUtils';

// import FileUploader from './components/FileUploader';

// function App() {
//   const [files, setFiles] = useState([]);
//   const [processingText, setProcessingText] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [ocrProgress, setOcrProgress] = useState(0);
//   const [extractedText, setExtractedText] = useState('');

//   // const handleFilesSelected = async (selectedFiles) => {
//   //   setError(null);
//   //   setExtractedText('');
//   //   setFiles(selectedFiles);
//   //   setLoading(true);
//   //   try {
//   //     let combinedText = '';
//   //     for (const file of selectedFiles) {
//   //       if (file.type === 'application/pdf') {
//   //         const text = await extractTextFromPDF(file);
//   //         combinedText += text + '\\n\\n';
//   //       } else if (file.type.startsWith('image/')) {
//   //         const text = await extractTextFromImage(file, setOcrProgress);
//   //         combinedText += text + '\\n\\n';
//   //       } else {
//   //         combinedText += '[Unsupported file type: ' + file.name + ']\\n\\n';
//   //       }
//   //     }
//   //     setExtractedText(combinedText);
//   //   } catch (err) {
//   //     setError('Error processing files: ' + err.message);
//   //   } finally {
//   //     setLoading(false);
//   //     setOcrProgress(0);
//   //   }
//   // };

//   const handleFilesSelected = async (selectedFiles) => {
//     setError(null);
//     setExtractedText('');
//     setFiles(selectedFiles);
//     setLoading(true);
  
//     try {
//       let combinedText = '';
  
//       for (const file of selectedFiles) {
//         let text = "";
  
//         // Case: PDF
//         if (file.type === 'application/pdf') {
//           text = await extractTextFromPDF(file);
  
//           // Detect image-based PDF → fallback to OCR
//           if (!text || text.trim().length < 10) {
//             console.warn(`PDF "${file.name}" seems scanned → performing OCR...`);
//             text = await extractTextFromImage(file, setOcrProgress);
//           }
//         }
  
//         // Case: Image
//         else if (file.type.startsWith('image/')) {
//           text = await extractTextFromImage(file, setOcrProgress);
//         }
  
//         // Unsupported file
//         else {
//           text = `[Unsupported file: ${file.name}]`;
//         }
  
//         combinedText += text + '\n\n';
//       }
  
//       setExtractedText(combinedText);
  
//     } catch (err) {
//       setError('Error processing files: ' + err.message);
//     } finally {
//       setLoading(false);
//       setOcrProgress(0);
//     }
//   };
  

//   return (
//     <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
//       <h1>Social Media Content Analyzer</h1>
//       <FileUploader onFilesSelected={handleFilesSelected} />

//       {loading && (
//         <div style={{ margin: '20px 0' }}>
//           <strong>Processing...</strong>
//           {ocrProgress > 0 && <span> OCR Progress: {(ocrProgress * 100).toFixed(2)}%</span>}
//         </div>
//       )}

//       {error && <p style={{ color: 'red' }}>{error}</p>}

//       {extractedText && (
//         <div style={{ whiteSpace: 'pre-wrap', backgroundColor: '#fff', padding: 15, borderRadius: 4, marginTop: 20, boxShadow: '0 1px 3px rgb(0 0 0 / 0.1)' }}>
//           <h3>Extracted Text:</h3>
//           <pre>{extractedText}</pre>
//         </div>
//       )}

//       {files.length > 0 && <div style={{ marginTop: 20 }}>
//         <h3>Uploaded Files:</h3>
//         <ul>
//           {files.map((file, idx) => (
//             <li key={idx}>{file.name}</li>
//           ))}
//         </ul>
//       </div>}
//     </div>
//   );
// }

// export default App;
