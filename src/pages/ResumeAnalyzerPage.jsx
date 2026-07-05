import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Layout from '../components/Layout';
import { aiAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Upload, FileText, CheckCircle, AlertCircle, TrendingUp, Zap, Download, RefreshCw } from 'lucide-react';

function ScoreRing({ score, size = 120 }) {
  const color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';
  const r = (size / 2) - 10;
  const circ = 2 * Math.PI * r;
  const pct = (score / 100) * circ;
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e2e8f0" strokeWidth="8" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={circ} strokeDashoffset={circ - pct} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1.5s ease' }} />
      </svg>
      <div className="absolute text-center">
        <div className="text-2xl font-black" style={{ color }}>{score}</div>
        <div className="text-xs font-medium" style={{ color: '#94a3b8' }}>ATS Score</div>
      </div>
    </div>
  );
}

export default function ResumeAnalyzerPage() {
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [jobRole, setJobRole] = useState('Software Engineer');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const onDrop = useCallback(async (acceptedFiles) => {
    const f = acceptedFiles[0];
    if (!f) return;
    setFile(f);
    // For demo: read text directly from file name + simulate text
    const text = await f.text().catch(() => `Resume file: ${f.name}\nCandidate with experience in software development, proficient in JavaScript, React, Node.js. Education: B.Tech Computer Science. Projects: E-commerce platform, Chat Application.`);
    setResumeText(text);
    toast.success(`${f.name} uploaded!`);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'application/pdf': ['.pdf'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'], 'text/plain': ['.txt'] }, maxFiles: 1
  });

  const handleAnalyze = async () => {
    if (!resumeText && !file) return toast.error('Please upload your resume first!');
    setLoading(true);
    try {
      const text = resumeText || `Sample resume for ${jobRole} analysis. Skills: JavaScript, React, Node.js. Education: B.Tech. Experience: 2 years frontend development.`;
      const { data } = await aiAPI.analyzeResume({ resumeText: text, jobRole });
      setAnalysis(data.analysis);
      if (data.mock) toast('Running with sample data. Add your Gemini API key for real analysis.', { icon: 'ℹ️' });
      else toast.success('Resume analyzed successfully!');
    } catch {
      toast.error('Analysis failed. Please try again.');
    } finally { setLoading(false); }
  };

  const tabs = ['overview', 'grammar', 'skills', 'improvements', 'improved'];

  return (
    <Layout>
      <div className="space-y-6 max-w-5xl">
        <div>
          <h1 className="text-2xl font-black mb-1">AI Resume Analyzer</h1>
          <p className="text-sm" style={{ color: '#64748b' }}>Upload your resume for ATS optimization, grammar analysis, and AI-powered improvements.</p>
        </div>

        {/* Upload section */}
        <div className="card p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Dropzone */}
            <div>
              <div {...getRootProps()} className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all"
                style={{ borderColor: isDragActive ? '#2563EB' : '#e2e8f0', background: isDragActive ? '#eff6ff' : 'transparent' }}>
                <input {...getInputProps()} />
                <Upload size={40} className="mx-auto mb-3" style={{ color: isDragActive ? '#2563EB' : '#94a3b8' }} />
                {file ? (
                  <div>
                    <p className="font-semibold text-sm" style={{ color: '#2563EB' }}>{file.name}</p>
                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{(file.size / 1024).toFixed(0)} KB</p>
                  </div>
                ) : (
                  <div>
                    <p className="font-semibold text-sm mb-1">Drag & drop your resume</p>
                    <p className="text-xs" style={{ color: '#94a3b8' }}>PDF, DOCX, or TXT (Max 10MB)</p>
                    <button className="btn-primary text-xs mt-3 py-2 px-4">Browse Files</button>
                  </div>
                )}
              </div>
              <p className="text-xs text-center mt-2" style={{ color: '#94a3b8' }}>Or paste your resume text below</p>
              <textarea className="input-field mt-2 text-xs" rows={4} placeholder="Paste your resume text here..."
                value={resumeText} onChange={e => setResumeText(e.target.value)} />
            </div>

            {/* Settings */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Target Job Role</label>
                <select className="input-field" value={jobRole} onChange={e => setJobRole(e.target.value)}>
                  {['Software Engineer', 'Frontend Developer', 'Full Stack Developer', 'Backend Developer', 'Data Analyst', 'AI/ML Engineer', 'Java Developer', 'DevOps Engineer', 'UI/UX Designer', 'Product Manager'].map(r => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div className="bg-blue-50 rounded-xl p-4" style={{ background: '#eff6ff' }}>
                <p className="text-sm font-semibold mb-2" style={{ color: '#2563EB' }}>What we analyze:</p>
                {['ATS compatibility score', 'Grammar & language issues', 'Action verb strength', 'Missing technical skills', 'Professional summary quality', 'Keyword optimization'].map(item => (
                  <div key={item} className="flex items-center gap-2 text-xs mb-1" style={{ color: '#1d4ed8' }}>
                    <CheckCircle size={12} /> {item}
                  </div>
                ))}
              </div>
              <button onClick={handleAnalyze} disabled={loading} className="btn-primary w-full justify-center py-3">
                {loading ? <><RefreshCw size={16} className="animate-spin" /> Analyzing...</> : <><Zap size={16} /> Analyze Resume</>}
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {analysis && (
          <div className="animate-fadeIn space-y-6">
            {/* Score overview */}
            <div className="card p-6">
              <div className="flex flex-wrap items-center gap-8">
                <ScoreRing score={analysis.atsScore} />
                <div className="flex-1">
                  <h2 className="text-xl font-black mb-1">Analysis Complete</h2>
                  <p className="text-sm mb-4" style={{ color: '#64748b' }}>{analysis.overallFeedback}</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Grammar Issues', value: analysis.grammarIssues?.length || 0, color: '#ef4444' },
                      { label: 'Missing Skills', value: analysis.missingSkills?.length || 0, color: '#f59e0b' },
                      { label: 'Keywords Found', value: analysis.keywords?.length || 0, color: '#10b981' },
                    ].map(({ label, value, color }) => (
                      <div key={label} className="text-center p-3 rounded-xl" style={{ background: `${color}10` }}>
                        <div className="text-2xl font-black" style={{ color }}>{value}</div>
                        <div className="text-xs" style={{ color: '#64748b' }}>{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="card overflow-hidden">
              <div className="flex border-b overflow-x-auto" style={{ borderColor: 'var(--border-light)' }}>
                {tabs.map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`px-5 py-3 text-sm font-semibold whitespace-nowrap capitalize transition-all ${activeTab === tab ? 'border-b-2 border-blue-600 text-blue-600' : ''}`}
                    style={{ color: activeTab === tab ? '#2563EB' : '#64748b' }}>
                    {tab === 'improved' ? 'Improved Summary' : tab}
                  </button>
                ))}
              </div>
              <div className="p-6">
                {activeTab === 'overview' && (
                  <div className="grid md:grid-cols-2 gap-4">
                    {Object.entries(analysis.sectionFeedback || {}).map(([section, feedback]) => (
                      <div key={section} className="p-4 rounded-xl" style={{ background: '#f8fafc' }}>
                        <h3 className="font-bold capitalize mb-1">{section}</h3>
                        <p className="text-sm" style={{ color: '#475569' }}>{feedback}</p>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === 'grammar' && (
                  <div className="space-y-3">
                    {analysis.grammarIssues?.map((issue, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: '#fef2f2' }}>
                        <AlertCircle size={16} style={{ color: '#ef4444' }} className="mt-0.5 shrink-0" />
                        <span className="text-sm">{issue}</span>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === 'skills' && (
                  <div>
                    <h3 className="font-semibold mb-3">Missing Skills for {jobRole}</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {analysis.missingSkills?.map(skill => (
                        <span key={skill} className="px-3 py-1 rounded-full text-sm font-medium" style={{ background: '#fef2f2', color: '#ef4444' }}>+ {skill}</span>
                      ))}
                    </div>
                    <h3 className="font-semibold mb-3">Keywords Found</h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.keywords?.map(kw => <span key={kw} className="skill-tag">{kw}</span>)}
                    </div>
                  </div>
                )}
                {activeTab === 'improvements' && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-3">Suggested Action Verb Replacements</h3>
                      {analysis.actionVerbs?.map((v, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl mb-2" style={{ background: '#f8fafc' }}>
                          <TrendingUp size={16} style={{ color: '#8b5cf6' }} />
                          <span className="text-sm">{v}</span>
                        </div>
                      ))}
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Summary Improvements</h3>
                      <p className="text-sm p-4 rounded-xl" style={{ background: '#eff6ff', color: '#1d4ed8' }}>{analysis.summaryImprovements}</p>
                    </div>
                  </div>
                )}
                {activeTab === 'improved' && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">AI-Improved Professional Summary</h3>
                      <button onClick={() => navigator.clipboard.writeText(analysis.improvedSummary)} className="text-xs btn-secondary py-1.5 px-3">Copy</button>
                    </div>
                    <div className="p-5 rounded-xl text-sm leading-relaxed" style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534' }}>
                      {analysis.improvedSummary}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
