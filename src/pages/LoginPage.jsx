import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Zap, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      if (data.success) {
        toast.success('Welcome back!');
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Please try again.');
    } finally { setLoading(false); }
  };

  const fillDemo = (role) => {
    const demos = {
      student: { email: 'student@demo.com', password: 'demo1234' },
      admin: { email: 'admin@demo.com', password: 'admin1234' },
      company: { email: 'company@demo.com', password: 'company1234' },
    };
    setForm(demos[role]);
    toast('Demo credentials filled!', { icon: '🎯' });
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'linear-gradient(135deg, #f8fafc, #eff6ff)' }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-12 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563EB, #7c3aed)' }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.3), transparent 60%)' }} />
        <div className="relative text-white text-center">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-8 mx-auto" style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)' }}>
            <Zap size={40} />
          </div>
          <h2 className="text-4xl font-black mb-4">Welcome Back!</h2>
          <p className="text-xl opacity-80 mb-8">Continue your career journey with AI-powered guidance.</p>
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto text-left">
            {['AI Resume Analysis', 'Skill Gap Detection', 'Mock Interviews', 'Job Matching'].map(f => (
              <div key={f} className="flex items-center gap-2 bg-white/10 rounded-xl p-3 text-sm font-medium">
                <div className="w-2 h-2 rounded-full bg-green-400" /> {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md animate-fadeIn">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563EB, #8b5cf6)' }}>
              <Zap size={18} color="white" />
            </div>
            <span className="font-black text-xl gradient-text">SkillBridge AI</span>
          </div>
          <h1 className="text-3xl font-black mb-2">Sign In</h1>
          <p className="mb-8 text-sm" style={{ color: '#64748b' }}>Enter your credentials to access your account</p>

          {/* Demo buttons */}
          <div className="flex gap-2 mb-6">
            {['student', 'admin', 'company'].map(role => (
              <button key={role} onClick={() => fillDemo(role)}
                className="flex-1 text-xs py-2 rounded-lg border font-medium capitalize hover:bg-blue-50 transition-colors"
                style={{ color: '#2563EB', borderColor: '#2563EB' }}>
                Demo {role}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-2">Email Address</label>
              <input type="email" className="input-field" placeholder="you@example.com" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} className="input-field pr-10" placeholder="••••••••"
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#94a3b8' }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="flex justify-end mt-1">
                <Link to="/forgot-password" className="text-xs font-medium hover:underline" style={{ color: '#2563EB' }}>Forgot password?</Link>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 text-base">
              {loading ? <div className="loader w-5 h-5 border-2 border-white border-t-transparent" style={{ borderTopColor: 'transparent' }} /> : <>Sign In <ArrowRight size={18} /></>}
            </button>
          </form>

          <p className="text-center mt-6 text-sm" style={{ color: '#64748b' }}>
            Don't have an account? <Link to="/register" className="font-semibold hover:underline" style={{ color: '#2563EB' }}>Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
