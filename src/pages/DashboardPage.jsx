import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import { userAPI, jobsAPI, internshipsAPI, notificationsAPI } from '../services/api';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap, FileText, BarChart3, Zap, ArrowRight, TrendingUp, Target, Clock, CheckCircle2, Bell } from 'lucide-react';

const DAILY_GOALS = [
  { id: 1, text: 'Upload or update your resume', done: false, path: '/resume-analyzer' },
  { id: 2, text: 'Complete skill gap analysis', done: false, path: '/skill-gap' },
  { id: 3, text: 'Practice 1 mock interview', done: false, path: '/mock-interview' },
  { id: 4, text: 'Solve 1 coding problem', done: false, path: '/coding' },
  { id: 5, text: 'Apply to 3 jobs', done: false, path: '/jobs' },
];

function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
          <Icon size={22} style={{ color }} />
        </div>
        <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ background: '#f0fdf4', color: '#16a34a' }}>+12%</span>
      </div>
      <div className="text-3xl font-black mb-1">{value}</div>
      <div className="text-sm" style={{ color: '#64748b' }}>{label}</div>
      {sub && <div className="text-xs mt-2" style={{ color: '#94a3b8' }}>{sub}</div>}
    </div>
  );
}

function JobCard({ job, type = 'job' }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border" style={{ borderColor: 'var(--border-light)' }}>
      <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg"
        style={{ background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', color: '#2563EB' }}>
        {job.company?.[0] || 'C'}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-sm truncate">{job.title}</div>
        <div className="text-xs" style={{ color: '#64748b' }}>{job.company} • {job.location}</div>
        {type === 'internship' ? (
          <div className="text-xs font-semibold mt-1" style={{ color: '#10b981' }}>₹{job.stipend?.toLocaleString()}/mo</div>
        ) : (
          <div className="text-xs font-semibold mt-1" style={{ color: '#10b981' }}>₹{Math.round(job.salaryMin / 100000)}L - ₹{Math.round(job.salaryMax / 100000)}L</div>
        )}
      </div>
      <Link to={type === 'internship' ? '/internships' : '/jobs'} className="text-xs font-semibold px-3 py-1.5 rounded-lg" style={{ background: '#eff6ff', color: '#2563EB' }}>
        Apply
      </Link>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { t } = useLang();
  const [jobs, setJobs] = useState([]);
  const [internships, setInternships] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [goals, setGoals] = useState(DAILY_GOALS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      jobsAPI.getJobs({ limit: 3 }).catch(() => ({ data: { jobs: [] } })),
      internshipsAPI.getInternships().catch(() => ({ data: { internships: [] } })),
      notificationsAPI.getAll().catch(() => ({ data: { notifications: [] } })),
    ]).then(([j, i, n]) => {
      setJobs(j.data.jobs?.slice(0, 3) || []);
      setInternships(i.data.internships?.slice(0, 3) || []);
      setNotifications(n.data.notifications?.slice(0, 3) || []);
    }).finally(() => setLoading(false));
  }, []);

  const resumeScore = user?.resumeScore || 68;
  const scoreColor = resumeScore >= 80 ? '#10b981' : resumeScore >= 60 ? '#f59e0b' : '#ef4444';

  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-black">
              {t('welcome')}, <span className="gradient-text">{user?.name?.split(' ')[0] || 'there'}! 👋</span>
            </h1>
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>Here's your career dashboard for today — let's make progress!</p>
          </div>
          <Link to="/resume-analyzer" className="btn-primary text-sm">
            <Zap size={16} /> Analyze Resume
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={FileText} label="Resume Score" value={`${resumeScore}/100`} color={scoreColor} sub="Upload resume to improve" />
          <StatCard icon={BarChart3} label="Skills Learned" value={user?.skillsLearned || 12} color="#8b5cf6" sub="This month" />
          <StatCard icon={Briefcase} label="Jobs Applied" value={user?.jobsApplied || 5} color="#0ea5e9" sub="3 shortlisted" />
          <StatCard icon={TrendingUp} label="Interview Score" value="74/100" color="#10b981" sub="Last mock session" />
        </div>

        {/* Resume Score Bar */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-bold text-lg">Resume Health Score</h2>
              <p className="text-sm" style={{ color: '#64748b' }}>Based on ATS analysis of your latest resume</p>
            </div>
            <span className="text-3xl font-black" style={{ color: scoreColor }}>{resumeScore}</span>
          </div>
          <div className="progress-bar mb-3">
            <div className="progress-fill" style={{ width: `${resumeScore}%`, background: `linear-gradient(90deg, ${scoreColor}, ${scoreColor}99)` }} />
          </div>
          <div className="flex gap-4 text-xs" style={{ color: '#64748b' }}>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-400" /> 0-40 Poor</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-yellow-400" /> 41-70 Average</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-400" /> 71-100 Great</span>
          </div>
          <Link to="/resume-analyzer" className="btn-primary text-sm mt-4 inline-flex">
            <FileText size={15} /> Improve Resume
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recommended Jobs */}
          <div className="lg:col-span-2 card p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-lg">{t('recommendedJobs')}</h2>
              <Link to="/jobs" className="text-sm font-semibold flex items-center gap-1" style={{ color: '#2563EB' }}>
                View all <ArrowRight size={14} />
              </Link>
            </div>
            {loading ? <div className="loader mx-auto" /> : (
              <div className="space-y-3">
                {jobs.length > 0 ? jobs.map(job => <JobCard key={job._id} job={job} />) : (
                  <div className="text-center py-8" style={{ color: '#94a3b8' }}>
                    <Briefcase size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Complete your profile to get personalized job recommendations</p>
                    <Link to="/profile" className="btn-primary text-sm mt-3 inline-flex">Complete Profile</Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Daily Goals */}
            <div className="card p-5">
              <h2 className="font-bold mb-4 flex items-center gap-2">
                <Target size={18} style={{ color: '#8b5cf6' }} /> {t('dailyGoals')}
              </h2>
              <div className="space-y-3">
                {goals.map(goal => (
                  <div key={goal.id} className="flex items-center gap-3">
                    <button onClick={() => setGoals(prev => prev.map(g => g.id === goal.id ? { ...g, done: !g.done } : g))}
                      className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                      style={{ borderColor: goal.done ? '#10b981' : '#e2e8f0', background: goal.done ? '#10b981' : 'transparent' }}>
                      {goal.done && <CheckCircle2 size={12} color="white" />}
                    </button>
                    <Link to={goal.path} className="text-xs hover:underline" style={{ color: goal.done ? '#94a3b8' : 'inherit', textDecoration: goal.done ? 'line-through' : 'none' }}>
                      {goal.text}
                    </Link>
                  </div>
                ))}
              </div>
              <div className="mt-4 progress-bar">
                <div className="progress-fill" style={{ width: `${(goals.filter(g => g.done).length / goals.length) * 100}%` }} />
              </div>
              <p className="text-xs mt-2" style={{ color: '#64748b' }}>{goals.filter(g => g.done).length}/{goals.length} goals completed today</p>
            </div>

            {/* Recommended Internships */}
            <div className="card p-5">
              <h2 className="font-bold mb-4 flex items-center gap-2">
                <GraduationCap size={18} style={{ color: '#0ea5e9' }} /> Top Internships
              </h2>
              <div className="space-y-3">
                {internships.slice(0, 2).map(i => <JobCard key={i._id} job={i} type="internship" />)}
              </div>
              <Link to="/internships" className="block text-center text-sm font-semibold mt-3" style={{ color: '#2563EB' }}>
                View all internships →
              </Link>
            </div>
          </div>
        </div>

        {/* Notifications preview */}
        {notifications.length > 0 && (
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg flex items-center gap-2"><Bell size={18} style={{ color: '#f59e0b' }} /> Recent Notifications</h2>
              <Link to="/notifications" className="text-sm font-semibold" style={{ color: '#2563EB' }}>View all →</Link>
            </div>
            <div className="space-y-3">
              {notifications.map(n => (
                <div key={n._id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: n.read ? 'transparent' : '#eff6ff' }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#eff6ff' }}>
                    <Bell size={14} style={{ color: '#2563EB' }} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{n.title}</div>
                    <div className="text-xs" style={{ color: '#64748b' }}>{n.message}</div>
                  </div>
                  {!n.read && <div className="w-2 h-2 rounded-full ml-auto" style={{ background: '#2563EB' }} />}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
