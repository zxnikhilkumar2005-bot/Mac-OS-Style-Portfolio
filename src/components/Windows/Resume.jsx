import React, { useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import MacWindow from './MacWindow'
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import "./resume.scss"

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

const Resume = ({ windowName, setWindowsState }) => {
    const [numPages, setNumPages] = useState(null);

    function onDocumentLoadSuccess({ numPages }) {
        setNumPages(numPages);
    }

    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState} >
            <div className="resume-window">
                <Document
                    file="/resume.pdf"
                    onLoadSuccess={onDocumentLoadSuccess}
                    className="pdf-document"
                >
                    {Array.from(new Array(numPages), (el, index) => (
                        <Page
                            key={`page_${index + 1}`}
                            pageNumber={index + 1}
                            renderTextLayer={false}
                            renderAnnotationLayer={false}
                            className="pdf-page"
                            width={window.innerWidth > 768 ? 600 : window.innerWidth - 40}
                        />
                    ))}
                </Document>
            </div>
        </MacWindow>
    )
}

export default Resume