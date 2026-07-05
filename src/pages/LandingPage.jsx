import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';
import { Zap, ArrowRight, Star, Users, Briefcase, BarChart3, Brain, Shield, Code2, Map, Sun, Moon } from 'lucide-react';

const features = [
  { icon: Brain, title: 'AI Resume Analyzer', desc: 'Get ATS score, grammar checks, and tailored improvement suggestions powered by Gemini AI.', color: '#2563EB' },
  { icon: BarChart3, title: 'Skill Gap Analyzer', desc: 'Identify missing skills for your dream role and get a personalized learning roadmap.', color: '#8b5cf6' },
  { icon: Map, title: 'Career Roadmap', desc: 'AI-generated beginner to advanced roadmaps with projects, certifications & interview prep.', color: '#0ea5e9' },
  { icon: Briefcase, title: 'Job Matching', desc: 'Smart job & internship recommendations based on your skills, education, and goals.', color: '#10b981' },
  { icon: Code2, title: 'Mock Interviews', desc: 'Practice HR, technical, and coding questions with AI evaluation and real-time feedback.', color: '#f59e0b' },
  { icon: Shield, title: 'Coding Practice', desc: 'Solve DSA problems in Java, Python, JS, C++ with an integrated code editor and test cases.', color: '#ef4444' },
];

const stats = [
  { value: '50,000+', label: 'Students Placed' },
  { value: '2,500+', label: 'Partner Companies' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '4.9★', label: 'Average Rating' },
];

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  const { t, toggleLang, lang } = useLang();

  return (
    <div style={{ minHeight: '100vh', background: theme === 'dark' ? '#0f172a' : '#f8fafc' }}>
      {/* Navbar */}
      <nav className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563EB, #8b5cf6)' }}>
            <Zap size={18} color="white" />
          </div>
          <span className="font-bold text-lg gradient-text">SkillBridge AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Jobs', 'Internships', 'Pricing'].map(item => (
            <a key={item} href="#" className="text-sm font-medium hover:text-blue-600 transition-colors" style={{ color: '#475569' }}>{item}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="p-2 rounded-xl hover:bg-gray-100 transition-colors" style={{ color: '#475569' }}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={toggleLang} className="text-xs font-semibold px-2 py-1 rounded-lg border" style={{ color: '#475569', borderColor: 'var(--border-light)' }}>
            {lang === 'en' ? 'தமிழ்' : 'EN'}
          </button>
          <Link to="/login" className="btn-secondary py-2 px-4 text-sm">{t('login')}</Link>
          <Link to="/register" className="btn-primary py-2 px-4 text-sm">{t('register')}</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-32 text-center">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: theme === 'dark'
            ? 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.15), transparent 70%)'
            : 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.08), transparent 70%)'
        }} />
        {/* Floating circles */}
        <div className="animate-float absolute top-20 left-10 w-16 h-16 rounded-2xl opacity-20" style={{ background: '#2563EB' }} />
        <div className="animate-float absolute top-32 right-20 w-10 h-10 rounded-full opacity-15" style={{ background: '#8b5cf6', animationDelay: '1s' }} />

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold" style={{ background: '#eff6ff', color: '#2563EB' }}>
          <Zap size={14} /> AI-Powered Career Platform
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
          Launch Your Dream<br />
          <span className="gradient-text">Career with AI</span>
        </h1>
        <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: '#64748b' }}>
          Analyze your resume, identify skill gaps, practice mock interviews, and find the perfect job — all powered by cutting-edge AI.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register" className="btn-primary text-base px-8 py-4">
            Get Started Free <ArrowRight size={18} />
          </Link>
          <Link to="/login" className="btn-secondary text-base px-8 py-4">
            View Demo
          </Link>
        </div>

        {/* Rating bar */}
        <div className="flex items-center justify-center gap-2 mt-10">
          <div className="flex">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />)}
          </div>
          <span className="text-sm font-medium" style={{ color: '#64748b' }}>Trusted by 50,000+ students</span>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ value, label }) => (
            <div key={label} className="card p-6 text-center">
              <div className="text-3xl font-black mb-1 gradient-text">{value}</div>
              <div className="text-sm" style={{ color: '#64748b' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16" id="features">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4">Everything You Need to<br /><span className="gradient-text">Succeed in Your Career</span></h2>
            <p className="text-lg" style={{ color: '#64748b' }}>18 powerful modules designed for students, fresh graduates, and job seekers</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card p-6 group">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: `${color}15` }}>
                  <Icon size={24} style={{ color }} />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto rounded-3xl p-12 text-center text-white" style={{ background: 'linear-gradient(135deg, #2563EB, #8b5cf6)' }}>
          <h2 className="text-4xl font-black mb-4">Ready to Level Up Your Career?</h2>
          <p className="text-lg mb-8 opacity-90">Join 50,000+ students who've already transformed their career paths with SkillBridge AI.</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-white text-blue-600 font-bold px-8 py-4 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1">
            Start for Free <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 border-t text-center" style={{ borderColor: 'var(--border-light)', color: '#94a3b8' }}>
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563EB, #8b5cf6)' }}>
            <Zap size={14} color="white" />
          </div>
          <span className="font-bold gradient-text">SkillBridge AI</span>
        </div>
        <p className="text-sm">© 2025 SkillBridge AI. All rights reserved. | Built with ❤️ for India's youth</p>
      </footer>
    </div>
  );
}
