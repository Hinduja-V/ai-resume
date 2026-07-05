import { useCallback, useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Layout from '../components/Layout';
import { aiAPI } from '../services/api';
import toast from 'react-hot-toast';
import {
  Upload,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Zap,
  RefreshCw,
  FileText,
  Download,
  XCircle,
  Sparkles,
} from 'lucide-react';

function ScoreRing({ score = 0, size = 124 }) {
  const color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';
  const r = size / 2 - 10;
  const circ = 2 * Math.PI * r;
  const pct = (score / 100) * circ;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e2e8f0" strokeWidth="8" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circ}
          strokeDashoffset={circ - pct}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.2s ease, stroke 0.3s ease' }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-3xl font-black" style={{ color }}>
          {score}
        </div>
        <div className="text-xs font-medium text-slate-400">ATS Score</div>
      </div>
    </div>
  );
}

function SectionCard({ title, children, icon: Icon }) {
  return (
    <div className="card p-5 sm:p-6 animate-fadeIn">
      <div className="flex items-center gap-2 mb-4">
        {Icon ? <Icon size={18} className="text-blue-600" /> : null}
        <h3 className="font-bold text-slate-900">{title}</h3>
      </div>
      {children}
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

  const tabs = useMemo(() => ['overview', 'grammar', 'skills', 'improvements', 'improved'], []);

  const loadFileText = async (f) => {
    try {
      const ext = f.name.split('.').pop()?.toLowerCase();
      if (ext === 'txt') return await f.text();
      return `Resume file: ${f.name}\nCandidate with experience in software development, proficient in JavaScript, React, Node.js. Education: B.Tech Computer Science. Projects: E-commerce platform, Chat Application.`;
    } catch {
      return `Resume file: ${f.name}\nCandidate with experience in software development, proficient in JavaScript, React, Node.js. Education: B.Tech Computer Science. Projects: E-commerce platform, Chat Application.`;
    }
  };

  const onDrop = useCallback(async (acceptedFiles) => {
    const f = acceptedFiles?.[0];
    if (!f) return;

    if (f.size > 10 * 1024 * 1024) {
      toast.error('File too large. Max size is 10MB.');
      return;
    }

    setFile(f);
    const text = await loadFileText(f);
    setResumeText(text);
    setAnalysis(null);
    setActiveTab('overview');
    toast.success(`${f.name} uploaded`);
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    maxFiles: 1,
    noClick: true,
    noKeyboard: true,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
    },
  });

  const handleAnalyze = async () => {
    const text = resumeText.trim();
    if (!text) return toast.error('Please upload or paste your resume first.');

    setLoading(true);
    const toastId = toast.loading('Analyzing resume...');

    try {
      const { data } = await aiAPI.analyzeResume({ resumeText: text, jobRole });
      setAnalysis(data.analysis);
      toast.dismiss(toastId);

      if (data.mock) {
        toast('Running with sample data. Add your Gemini API key for real analysis.', { icon: 'ℹ️' });
      } else {
        toast.success('Resume analyzed successfully!');
      }
    } catch {
      toast.dismiss(toastId);
      toast.error('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setFile(null);
    setResumeText('');
    setAnalysis(null);
    setActiveTab('overview');
    toast.success('Cleared');
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(analysis?.improvedSummary || '');
      toast.success('Copied to clipboard');
    } catch {
      toast.error('Copy failed');
    }
  };

  return (
    <Layout>
      <div className="space-y-6 max-w-6xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-black mb-1 bg-gradient-to-r from-blue-700 to-violet-700 bg-clip-text text-transparent">
              AI Resume Analyzer
            </h1>
            <p className="text-sm text-slate-500">
              Upload your resume for ATS optimization, grammar review, and AI-powered improvements.
            </p>
          </div>

          <button onClick={clearAll} type="button" className="btn-secondary inline-flex items-center gap-2">
            <XCircle size={16} />
            Reset
          </button>
        </div>

        <div className="grid xl:grid-cols-2 gap-6">
          <SectionCard title="Upload Resume" icon={Upload}>
            <div
              {...getRootProps({
                className:
                  'border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5',
              })}
              style={{
                borderColor: isDragActive ? '#2563EB' : '#e2e8f0',
                background: isDragActive ? '#eff6ff' : 'linear-gradient(180deg, #ffffff, #f8fafc)',
              }}
              aria-label="Resume upload area"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  open();
                }
              }}
            >
              <input {...getInputProps()} />
              <div className="mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-4 bg-blue-50 text-blue-600">
                <Upload size={28} className={isDragActive ? 'animate-bounce' : ''} />
              </div>

              {file ? (
                <div className="space-y-2 animate-fadeIn">
                  <p className="font-semibold text-sm text-blue-700">{file.name}</p>
                  <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(0)} KB</p>
                  <p className="text-xs text-slate-400">Drop another file or click browse to replace</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="font-semibold text-sm text-slate-900">Drag & drop your resume</p>
                  <p className="text-xs text-slate-500">PDF, DOCX, or TXT. Max 10MB.</p>
                </div>
              )}

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <button type="button" onClick={open} className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-2">
                  <FileText size={14} />
                  Browse Files
                </button>
                <button
                  type="button"
                  onClick={() => setResumeText((prev) => prev || '')}
                  className="btn-secondary text-xs py-2 px-4 inline-flex items-center gap-2"
                >
                  <Sparkles size={14} />
                  Use Pasted Text
                </button>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="resumeText" className="block text-sm font-semibold mb-2 text-slate-700">
                Paste Resume Text
              </label>
              <textarea
                id="resumeText"
                className="input-field text-sm min-h-[160px]"
                placeholder="Paste your resume text here..."
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
              />
            </div>
          </SectionCard>

          <SectionCard title="Analysis Settings" icon={Zap}>
            <div className="space-y-4">
              <div>
                <label htmlFor="jobRole" className="block text-sm font-semibold mb-2 text-slate-700">
                  Target Job Role
                </label>
                <select id="jobRole" className="input-field" value={jobRole} onChange={(e) => setJobRole(e.target.value)}>
                  {[
                    'Software Engineer',
                    'Frontend Developer',
                    'Full Stack Developer',
                    'Backend Developer',
                    'Data Analyst',
                    'AI/ML Engineer',
                    'Java Developer',
                    'DevOps Engineer',
                    'UI/UX Designer',
                    'Product Manager',
                  ].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div className="rounded-2xl p-4 bg-blue-50 border border-blue-100">
                <p className="text-sm font-semibold mb-3 text-blue-700">What we analyze</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {[
                    'ATS compatibility score',
                    'Grammar & language issues',
                    'Action verb strength',
                    'Missing technical skills',
                    'Professional summary quality',
                    'Keyword optimization',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-blue-700">
                      <CheckCircle size={12} className="shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={loading || !resumeText.trim()}
                className="btn-primary w-full justify-center py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap size={16} />
                    Analyze Resume
                  </>
                )}
              </button>
            </div>
          </SectionCard>
        </div>

        {analysis && (
          <div className="space-y-6 animate-fadeIn">
            <div className="card p-6">
              <div className="flex flex-wrap items-center gap-8">
                <ScoreRing score={analysis.atsScore || 0} />
                <div className="flex-1">
                  <h2 className="text-xl font-black mb-1 text-slate-900">Analysis Complete</h2>
                  <p className="text-sm mb-4 text-slate-500">{analysis.overallFeedback}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { label: 'Grammar Issues', value: analysis.grammarIssues?.length || 0, color: '#ef4444' },
                      { label: 'Missing Skills', value: analysis.missingSkills?.length || 0, color: '#f59e0b' },
                      { label: 'Keywords Found', value: analysis.keywords?.length || 0, color: '#10b981' },
                    ].map(({ label, value, color }) => (
                      <div key={label} className="text-center p-4 rounded-2xl border" style={{ background: `${color}10`, borderColor: `${color}20` }}>
                        <div className="text-2xl font-black" style={{ color }}>{value}</div>
                        <div className="text-xs text-slate-500">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="flex border-b overflow-x-auto bg-slate-50" style={{ borderColor: 'var(--border-light)' }}>
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-5 py-3 text-sm font-semibold whitespace-nowrap capitalize transition-all duration-200 ${
                      activeTab === tab ? 'border-b-2 border-blue-600 text-blue-600 bg-white' : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {tab === 'improved' ? 'Improved Summary' : tab}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === 'overview' && (
                  <div className="grid md:grid-cols-2 gap-4">
                    {Object.entries(analysis.sectionFeedback || {}).map(([section, feedback]) => (
                      <div key={section} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                        <h3 className="font-bold capitalize mb-1 text-slate-900">{section}</h3>
                        <p className="text-sm text-slate-600">{feedback}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'grammar' && (
                  <div className="space-y-3">
                    {analysis.grammarIssues?.length ? (
                      analysis.grammarIssues.map((issue, i) => (
                        <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-red-50 border border-red-100">
                          <AlertCircle size={16} className="mt-0.5 shrink-0 text-red-500" />
                          <span className="text-sm text-slate-700">{issue}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">No grammar issues found.</p>
                    )}
                  </div>
                )}

                {activeTab === 'skills' && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-semibold mb-3 text-slate-900">Missing Skills for {jobRole}</h3>
                      <div className="flex flex-wrap gap-2">
                        {analysis.missingSkills?.length ? (
                          analysis.missingSkills.map((skill) => (
                            <span key={skill} className="px-3 py-1 rounded-full text-sm font-medium bg-red-50 text-red-600 border border-red-100">
                              + {skill}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-slate-500">No critical missing skills detected.</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3 text-slate-900">Keywords Found</h3>
                      <div className="flex flex-wrap gap-2">
                        {analysis.keywords?.length ? (
                          analysis.keywords.map((kw) => (
                            <span key={kw} className="skill-tag">
                              {kw}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-slate-500">No keywords detected.</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'improvements' && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-semibold mb-3 text-slate-900">Suggested Action Verb Replacements</h3>
                      <div className="space-y-2">
                        {analysis.actionVerbs?.length ? (
                          analysis.actionVerbs.map((v, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                              <TrendingUp size={16} className="text-violet-600 shrink-0" />
                              <span className="text-sm text-slate-700">{v}</span>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-slate-500">No action verb suggestions available.</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2 text-slate-900">Summary Improvements</h3>
                      <p className="text-sm p-4 rounded-xl bg-blue-50 border border-blue-100 text-blue-800">
                        {analysis.summaryImprovements || 'No summary improvements available.'}
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'improved' && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-slate-900">AI-Improved Professional Summary</h3>
                      <button onClick={copySummary} className="text-xs btn-secondary py-1.5 px-3 inline-flex items-center gap-2">
                        <Download size={14} />
                        Copy
                      </button>
                    </div>

                    <div className="p-5 rounded-xl text-sm leading-relaxed bg-green-50 border border-green-200 text-green-800">
                      {analysis.improvedSummary || 'No improved summary generated.'}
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