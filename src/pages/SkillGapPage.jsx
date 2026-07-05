import { useState } from 'react';
import Layout from '../components/Layout';
import { aiAPI } from '../services/api';
import toast from 'react-hot-toast';
import { BarChart3, Zap, Clock, TrendingUp, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';

const JOB_ROLES = ['Software Engineer', 'Frontend Developer', 'Full Stack Developer', 'Backend Developer', 'Data Analyst', 'AI Engineer', 'Java Developer', 'DevOps Engineer', 'Android Developer', 'Cloud Engineer'];
const COMMON_SKILLS = ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'SQL', 'MongoDB', 'TypeScript', 'Docker', 'AWS', 'Git', 'CSS', 'HTML', 'C++', 'Spring Boot', 'GraphQL', 'Kubernetes', 'TensorFlow'];

const PRIORITY_COLORS = { High: '#ef4444', Medium: '#f59e0b', Low: '#10b981' };

export default function SkillGapPage() {
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [customSkill, setCustomSkill] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const toggleSkill = (skill) => setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);

  const addCustomSkill = () => {
    if (customSkill && !selectedSkills.includes(customSkill)) {
      setSelectedSkills(prev => [...prev, customSkill]);
      setCustomSkill('');
    }
  };

  const handleAnalyze = async () => {
    if (!selectedRole) return toast.error('Please select a desired job role!');
    if (selectedSkills.length === 0) return toast.error('Please add at least one current skill!');
    setLoading(true);
    try {
      const { data } = await aiAPI.analyzeSkillGap({ currentSkills: selectedSkills, desiredRole: selectedRole });
      setAnalysis(data.skillGap);
      if (data.mock) toast('Running with sample data. Add Gemini API key for personalized analysis.', { icon: 'ℹ️' });
      else toast.success('Skill gap analysis complete!');
    } catch { toast.error('Analysis failed. Please try again.'); }
    finally { setLoading(false); }
  };

  return (
    <Layout>
      <div className="space-y-6 max-w-5xl">
        <div>
          <h1 className="text-2xl font-black mb-1">AI Skill Gap Analyzer</h1>
          <p className="text-sm" style={{ color: '#64748b' }}>Identify what skills you need to land your dream job role.</p>
        </div>

        {!analysis ? (
          <div className="card p-8 space-y-6">
            {/* Step 1: Select Role */}
            <div>
              <h2 className="font-bold text-lg mb-3">Step 1: Choose Your Target Role</h2>
              <div className="flex flex-wrap gap-2">
                {JOB_ROLES.map(role => (
                  <button key={role} onClick={() => setSelectedRole(role)}
                    className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                    style={{ background: selectedRole === role ? '#2563EB' : '#f1f5f9', color: selectedRole === role ? 'white' : '#475569' }}>
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Current Skills */}
            <div>
              <h2 className="font-bold text-lg mb-3">Step 2: Select Your Current Skills</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {COMMON_SKILLS.map(skill => (
                  <button key={skill} onClick={() => toggleSkill(skill)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium border-2 transition-all"
                    style={{ borderColor: selectedSkills.includes(skill) ? '#2563EB' : '#e2e8f0', background: selectedSkills.includes(skill) ? '#eff6ff' : 'transparent', color: selectedSkills.includes(skill) ? '#2563EB' : '#64748b' }}>
                    {selectedSkills.includes(skill) ? '✓ ' : ''}{skill}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input className="input-field text-sm flex-1" placeholder="Add a custom skill..." value={customSkill} onChange={e => setCustomSkill(e.target.value)} onKeyDown={e => e.key === 'Enter' && addCustomSkill()} />
                <button onClick={addCustomSkill} className="btn-secondary py-2 px-4 text-sm">Add</button>
              </div>
              {selectedSkills.length > 0 && (
                <div className="mt-3">
                  <p className="text-xs font-semibold mb-2" style={{ color: '#64748b' }}>Selected ({selectedSkills.length}):</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedSkills.map(s => (
                      <span key={s} className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium" style={{ background: '#eff6ff', color: '#2563EB' }}>
                        {s} <button onClick={() => toggleSkill(s)} className="hover:text-red-500">×</button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button onClick={handleAnalyze} disabled={loading} className="btn-primary py-3 px-8">
              {loading ? <><RefreshCw size={16} className="animate-spin" /> Analyzing...</> : <><Zap size={16} /> Analyze Skill Gap</>}
            </button>
          </div>
        ) : (
          <div className="space-y-6 animate-fadeIn">
            {/* Match score */}
            <div className="card p-6 flex flex-wrap items-center gap-6">
              <div className="text-center">
                <div className="text-5xl font-black mb-1 gradient-text">{analysis.matchPercentage}%</div>
                <div className="text-sm" style={{ color: '#64748b' }}>Profile Match</div>
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-lg mb-1">Your match for <span style={{ color: '#2563EB' }}>{selectedRole}</span></h2>
                <p className="text-sm mb-3" style={{ color: '#64748b' }}>You have {analysis.existingStrengths?.length} of {analysis.requiredSkills?.length} required skills. Here's your personalized gap analysis.</p>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${analysis.matchPercentage}%` }} />
                </div>
                <div className="flex gap-4 mt-2 text-xs" style={{ color: '#64748b' }}>
                  <span>Est. time to close gap: <strong>{analysis.estimatedTotalTime}</strong></span>
                </div>
              </div>
              <button onClick={() => setAnalysis(null)} className="btn-secondary text-sm py-2 px-4">
                <RefreshCw size={14} /> Re-analyze
              </button>
            </div>

            {/* Missing skills */}
            <div className="card p-6">
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><AlertTriangle size={18} style={{ color: '#f59e0b' }} /> Skills to Learn</h2>
              <div className="space-y-4">
                {analysis.missingSkills?.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: '#f8fafc' }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm"
                      style={{ background: `${PRIORITY_COLORS[item.priority]}20`, color: PRIORITY_COLORS[item.priority] }}>
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm">{item.skill}</span>
                        <span className="badge text-xs px-2 py-0.5 rounded-full font-semibold"
                          style={{ background: `${PRIORITY_COLORS[item.priority]}20`, color: PRIORITY_COLORS[item.priority] }}>
                          {item.priority}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs" style={{ color: '#64748b' }}>
                        <span className="flex items-center gap-1"><Clock size={11} /> {item.estimatedTime}</span>
                        {item.resources?.slice(0, 2).map(r => (
                          <span key={r} className="skill-tag">{r}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Existing strengths */}
              <div className="card p-6">
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><CheckCircle size={18} style={{ color: '#10b981' }} /> Your Strengths</h2>
                <div className="flex flex-wrap gap-2">
                  {analysis.existingStrengths?.map(s => (
                    <span key={s} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: '#f0fdf4', color: '#16a34a' }}>✓ {s}</span>
                  ))}
                </div>
              </div>

              {/* Roadmap preview */}
              <div className="card p-6">
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><TrendingUp size={18} style={{ color: '#8b5cf6' }} /> Quick Roadmap</h2>
                {Object.entries(analysis.roadmap || {}).map(([level, skills]) => (
                  <div key={level} className="mb-3">
                    <div className="text-xs font-bold uppercase tracking-wider mb-1 capitalize" style={{ color: '#94a3b8' }}>{level}</div>
                    <div className="flex flex-wrap gap-1">
                      {skills.slice(0, 3).map(s => <span key={s} className="skill-tag text-xs">{s}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
