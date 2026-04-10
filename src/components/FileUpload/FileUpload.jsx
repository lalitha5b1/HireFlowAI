import React, { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle, FileUp } from 'lucide-react';
import './FileUpload.css';

const FileUpload = ({ onFileSelect, accept = ".pdf,.doc,.docx" }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (file) => {
    setSelectedFile(file);
    setIsProcessing(true);
    // Simulate parsing delay
    setTimeout(() => {
      setIsProcessing(false);
      onFileSelect(file);
    }, 1500);
  };

  return (
    <div className="file-upload">
      <div 
        className={`file-upload__dropzone ${dragActive ? 'file-upload__dropzone--active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >
        <input 
          ref={inputRef}
          type="file" 
          className="file-upload__input" 
          accept={accept}
          onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])}
        />
        
        <div className="file-upload__icon-wrapper">
          {isProcessing ? <Upload className="animate-spin" size={32} /> : <FileUp size={32} />}
        </div>
        
        <h3 className="file-upload__title">
          {isProcessing ? 'Analyzing Resume...' : 'Upload your resume'}
        </h3>
        <p className="file-upload__subtitle">
          Drag and drop your PDF, DOC or DOCX file here
        </p>
        
        <button className="btn--outline mt-4 border-dashed">
          Browse Files
        </button>
      </div>

      {selectedFile && !isProcessing && (
        <div className="file-upload__preview">
          <div className="file-upload__preview-info">
            <FileText className="file-upload__preview-icon" size={20} />
            <div>
              <p className="file-upload__preview-name">{selectedFile.name}</p>
              <p className="file-upload__preview-size">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
          <button className="text-danger hover:bg-danger/10 p-2 rounded-lg transition-colors" onClick={() => setSelectedFile(null)}>
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
