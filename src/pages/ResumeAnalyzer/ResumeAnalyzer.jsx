import React, { useState } from 'react';
import FileUpload from '../../components/FileUpload/FileUpload';
import ResumePreview from '../../components/ResumePreview/ResumePreview';
import { 
  Sparkles, 
  Search, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Lightbulb, 
  RefreshCw 
} from 'lucide-react';
import './ResumeAnalyzer.css';

const ResumeAnalyzer = () => {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [uploadOption, setUploadOption] = useState('paste'); // 'paste' or 'upload'

  const handleAnalyze = () => {
    if (!resumeText || !jobDescription) return;
    
    setIsAnalyzing(true);
    setResult(null);

    // Simulate AI Analysis logic
    setTimeout(() => {
      const score = Math.floor(Math.random() * 41) + 55; // 55% - 95%
      setResult({
        score,
        keywords: ['React', 'TypeScript', 'Node.js', 'AWS', 'Tailwind', 'REST APIs'],
        missing: ['GraphQL', 'Docker', 'Kubernetes'],
        suggestions: [
          "Quantify your accomplishments with metrics (e.g., 'Improved performance by 30%')",
          "Add more focus on containerization technologies mentioned in the JD",
          "Ensure your contact information is clearly visible at the top"
        ]
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  const onFileSelect = (file) => {
    // Mock simulation: set some dummy text when a file is "uploaded"
    setResumeText("PDF CONTENT EXTRACTED:\n\nExperienced Developer with 5+ years of experience in React and Node.js. Successfully delivered multiple full-stack projects using modern cloud technologies...");
    setUploadOption('paste'); // Switch view to see the "extracted" text
  };

  return (
    <div className="analyzer container mx-auto px-6">
      <header className="analyzer-header animate-fade-in">
        <div className="analyzer-header__badge">
          <Sparkles size={16} /> Intelligent Career Assistant
        </div>
        <h1 className="analyzer-header__title">Precision Resume <span className="text-secondary">Analyzer</span></h1>
        <p className="analyzer-header__subtitle">Optimize your resume for any job description and increase your interview chances by up to 80%.</p>
      </header>

      <div className="analyzer-grid">
        <div className="analyzer-input animate-slide-up delay-100">
          <div className="analyzer-input__header">
            <h3 className="analyzer-input__title"><FileText size={20} className="text-primary" /> Your Resume</h3>
            <div className="flex gap-2">
                <button 
                    className={`badge ${uploadOption === 'paste' ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary'}`}
                    onClick={() => setUploadOption('paste')}
                >
                    Paste Text
                </button>
                <button 
                    className={`badge ${uploadOption === 'upload' ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary'}`}
                    onClick={() => setUploadOption('upload')}
                >
                    Upload File
                </button>
            </div>
          </div>
          
          {uploadOption === 'paste' ? (
            <textarea 
              className="analyzer-input__textarea"
              placeholder="Paste your resume content here..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
            />
          ) : (
            <div className="h-80 flex items-center justify-center border-2 border-dashed border-border-color rounded-2xl bg-bg-secondary p-8">
                <FileUpload onFileSelect={onFileSelect} />
            </div>
          )}
        </div>

        <div className="analyzer-input animate-slide-up delay-200">
          <div className="analyzer-input__header">
            <h3 className="analyzer-input__title"><Search size={20} className="text-secondary" /> Job Description</h3>
          </div>
          <textarea 
            className="analyzer-input__textarea"
            placeholder="Paste the job requirements and description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>
      </div>

      <div className="analyzer-action animate-fade-in delay-300">
        <button 
          className="analyzer-btn flex items-center gap-3"
          onClick={handleAnalyze}
          disabled={!resumeText || !jobDescription || isAnalyzing}
        >
          {isAnalyzing ? (
            <>
              <RefreshCw size={24} className="animate-spin" />
              <span>Analyzing Match Profile...</span>
            </>
          ) : (
            <>
              <Sparkles size={24} />
              <span className="font-black uppercase tracking-widest">Start AI Analysis</span>
            </>
          )}
        </button>
      </div>

      {result && (
        <div className="analyzer-result animate-scale-in">
          <div className="analyzer-score">
             <div className="analyzer-score__circle">
               <svg className="w-full h-full transform -rotate-90">
                 <circle cx="80" cy="80" r="70" stroke="var(--bg-secondary)" strokeWidth="12" fill="transparent" />
                 <circle 
                   cx="80" cy="80" r="70" 
                   stroke="var(--secondary)" 
                   strokeWidth="12" 
                   fill="transparent" 
                   strokeDasharray={440}
                   strokeDashoffset={440 - (440 * result.score) / 100}
                   className="transition-all duration-1000 ease-out"
                 />
               </svg>
               <div className="analyzer-score__value">
                 <span className="text-4xl font-black">{result.score}%</span>
                 <span className="text-[10px] font-bold text-text-secondary uppercase">Match Score</span>
               </div>
             </div>
             <p className="text-text-secondary font-bold text-sm tracking-wide">Awesome! Your profile strongly aligns with this role.</p>
          </div>

          <div className="analyzer-sections">
            <div className="analyzer-section">
              <h4 className="analyzer-section__title text-secondary"><CheckCircle2 size={18} /> Keyword Matches</h4>
              <div className="analyzer-tags">
                {result.keywords.map(kw => <span key={kw} className="analyzer-tag analyzer-tag--match">{kw}</span>)}
              </div>
            </div>
            <div className="analyzer-section">
              <h4 className="analyzer-section__title text-danger"><AlertCircle size={18} /> Skill Gaps Identified</h4>
              <div className="analyzer-tags">
                {result.missing.map(kw => <span key={kw} className="analyzer-tag analyzer-tag--miss">{kw}</span>)}
              </div>
            </div>
          </div>

          <div className="mt-12 p-8 bg-white rounded-2xl border border-secondary/20 border-l-8 border-l-secondary shadow-lg">
             <h4 className="analyzer-section__title text-text-primary mb-2"><Lightbulb size={20} className="text-accent" /> AI Optimization Suggestions</h4>
             <ul className="space-y-3">
                {result.suggestions.map((s, i) => (
                    <li key={i} className="text-sm font-semibold text-text-secondary flex gap-3">
                        <div className="w-5 h-5 bg-secondary/10 text-secondary rounded-full flex items-center justify-center shrink-0 mt-0.5">•</div>
                        {s}
                    </li>
                ))}
             </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
