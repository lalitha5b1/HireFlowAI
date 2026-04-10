import React, { useState } from 'react';
import { FileSearch, Sparkles, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

const ResumeAnalyzer = () => {
  const [resume, setResume] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const analyze = () => {
    if (!resume || !jobDesc) return;
    
    setIsAnalyzing(true);
    
    // Mock analysis delay
    setTimeout(() => {
      const matchScore = Math.floor(Math.random() * 41) + 50; // 50-90%
      const commonKeywords = ['React', 'Tailwind CSS', 'JavaScript', 'Problem Solving', 'Team Player'];
      const missingSkills = ['Node.js', 'AWS', 'GraphQL', 'Docker'];
      
      setResult({
        score: matchScore,
        keywords: commonKeywords.sort(() => 0.5 - Math.random()).slice(0, 3),
        missing: missingSkills.sort(() => 0.5 - Math.random()).slice(0, 2),
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-5xl mx-auto">
      <div className="text-center mb-12 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-4 uppercase tracking-wider">
            <Sparkles size={16} />
            AI-Powered Analysis
        </div>
        <h1 className="text-4xl font-black text-gray-900 mb-2">Resume Analyzer</h1>
        <p className="text-gray-500 font-medium max-w-2xl mx-auto">
          Paste your resume and job description to see how well they match. Our AI will highlight key skills and missing keywords.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        <div className="space-y-4 animate-slide-up stagger-1" style={{animationFillMode: 'both'}}>
          <div className="flex items-center justify-between">
            <label className="font-bold text-gray-700 flex items-center gap-2">
                <FileSearch size={18} className="text-primary" />
                Resume Text
            </label>
            <span className="text-xs font-bold text-gray-400 uppercase">{resume.length} characters</span>
          </div>
          <textarea
            className="w-full h-64 p-6 rounded-3xl border border-border focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all resize-none shadow-sm"
            placeholder="Paste your resume content here..."
            value={resume}
            onChange={(e) => setResume(e.target.value)}
          />
        </div>

        <div className="space-y-4 animate-slide-up stagger-2" style={{animationFillMode: 'both'}}>
          <div className="flex items-center justify-between">
            <label className="font-bold text-gray-700 flex items-center gap-2">
                <FileSearch size={18} className="text-secondary" />
                Job Description
            </label>
            <span className="text-xs font-bold text-gray-400 uppercase">{jobDesc.length} characters</span>
          </div>
          <textarea
            className="w-full h-64 p-6 rounded-3xl border border-border focus:ring-4 focus:ring-secondary/5 focus:border-secondary transition-all resize-none shadow-sm"
            placeholder="Paste the job description here..."
            value={jobDesc}
            onChange={(e) => setJobDesc(e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-center mb-12 animate-fade-in stagger-3" style={{animationFillMode: 'both'}}>
        <button
          onClick={analyze}
          disabled={!resume || !jobDesc || isAnalyzing}
          className="btn-primary px-12 py-5 rounded-2xl flex items-center gap-3 text-lg group disabled:grayscale"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw size={24} className="animate-spin" />
              <span>Analyzing Match...</span>
            </>
          ) : (
            <>
              <Sparkles size={24} className="transition-transform group-hover:rotate-12" />
              <span className="font-bold">Analyze Match Score</span>
            </>
          )}
        </button>
      </div>

      {result && !isAnalyzing && (
        <div className="card p-8 animate-scale-in bg-gradient-to-br from-white to-gray-50/50 border-primary/10 shadow-2xl shadow-primary/5">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  className="text-gray-100"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={440}
                  strokeDashoffset={440 - (440 * result.score) / 100}
                  className="text-primary transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-black text-gray-900">{result.score}%</span>
                <span className="text-xs font-bold text-gray-500 uppercase">Match Score</span>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold flex items-center gap-2 text-green-600">
                  <CheckCircle2 size={18} />
                  Matching Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.keywords.map(kw => (
                    <span key={kw} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-bold flex items-center gap-2 text-red-500">
                  <AlertCircle size={18} />
                  Missing Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.missing.map(sk => (
                    <span key={sk} className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold border border-red-100">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-10 p-5 bg-white rounded-2xl border border-border shadow-sm">
            <h4 className="font-bold text-gray-900 mb-2">AI Recommendation:</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Based on your score of {result.score}%, we recommend adding more focus on 
              <span className="font-bold text-primary"> {result.missing.join(' and ')} </span> 
              to increase your chances. Your experience with {result.keywords[0]} is a strong match for this role!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
