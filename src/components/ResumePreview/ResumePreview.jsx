import React from 'react';
import { FileText, Download, Maximize2, X } from 'lucide-react';
import './ResumePreview.css';

const ResumePreview = ({ content, fileName, onClose }) => {
  if (!content) return null;

  return (
    <div className="resume-preview animate-scale-in">
      <div className="resume-preview__header">
        <div className="resume-preview__title">
          <FileText size={20} className="text-primary" />
          <span>{fileName || 'resume_content.txt'}</span>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-white rounded-lg transition-colors text-text-secondary">
             <Download size={18} />
          </button>
          {onClose && (
            <button onClick={onClose} className="p-2 hover:bg-white rounded-lg transition-colors text-danger">
              <X size={18} />
            </button>
          )}
        </div>
      </div>
      
      <div className="resume-preview__content">
        {content}
      </div>

      <div className="resume-preview__footer">
        <span className="text-[10px] font-black text-text-secondary uppercase tracking-widest">
           Detected as: Text/Plain Content
        </span>
      </div>
    </div>
  );
};

export default ResumePreview;
