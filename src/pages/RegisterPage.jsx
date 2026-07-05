import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Zap, User, Building2, Shield } from 'lucide-react';

const roles = [
  { id: 'student', label: 'Student / Job Seeker', icon: User, desc: 'Find jobs, build skills, and get career guidance' },
  { id: 'company', label: 'Company / Recruiter', icon: Building2, desc: 'Post jobs and find top talent' },
  { id: 'admin', label: 'Administrator', icon: Shield, desc: 'Manage the platform' },
];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'student' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match!');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters!');
    setLoading(true);
    try {
      const data = await register(form);
      if (data.success) {
        toast.success('Account created successfully! 🎉');
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'linear-gradient(135deg, #f8fafc, #eff6ff)' }}>
      <div className="w-full max-w-lg animate-fadeIn">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563EB, #8b5cf6)' }}>
            <Zap size={20} color="white" />
          </div>
          <span className="font-black text-2xl gradient-text">SkillBridge AI</span>
        </div>

        <div className="card p-8">
          <h1 className="text-2xl font-black mb-1">Create Account</h1>
          <p className="text-sm mb-6" style={{ color: '#64748b' }}>Join 50,000+ students building their dream careers</p>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${step >= s ? 'text-white' : 'text-gray-400 border-2'}`}
                  style={step >= s ? { background: 'linear-gradient(135deg, #2563EB, #8b5cf6)' } : { borderColor: '#e2e8f0' }}>
                  {s}
                </div>
                {s < 2 && <div className="flex-1 h-0.5 w-16" style={{ background: step > s ? '#2563EB' : '#e2e8f0' }} />}
              </div>
            ))}
            <div className="ml-2 text-sm" style={{ color: '#64748b' }}>{step === 1 ? 'Choose Role' : 'Your Details'}</div>
          </div>

          {step === 1 && (
            <div className="space-y-3 animate-fadeIn">
              <p className="text-sm font-semibold mb-4">I am joining as a...</p>
              {roles.map(({ id, label, icon: Icon, desc }) => (
                <button key={id} type="button" onClick={() => { setForm({ ...form, role: id }); setStep(2); }}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${form.role === id ? 'border-blue-500' : 'border-transparent hover:border-gray-200'}`}
                  style={{ background: form.role === id ? '#eff6ff' : 'var(--card-light)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#eff6ff' }}>
                    <Icon size={20} style={{ color: '#2563EB' }} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{label}</div>
                    <div className="text-xs" style={{ color: '#64748b' }}>{desc}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-5 animate-fadeIn">
              <button type="button" onClick={() => setStep(1)} className="text-sm font-medium hover:underline" style={{ color: '#64748b' }}>← Back</button>
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <input className="input-field" placeholder="John Doe" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email Address</label>
                <input type="email" className="input-field" placeholder="you@example.com" value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Password</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} className="input-field pr-10" placeholder="Min 6 characters"
                    value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                  <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#94a3b8' }}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Confirm Password</label>
                <input type="password" className="input-field" placeholder="••••••••"
                  value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })} required />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 text-base">
                {loading ? 'Creating Account...' : 'Create Account 🚀'}
              </button>
            </form>
          )}
        </div>

        <p className="text-center mt-4 text-sm" style={{ color: '#64748b' }}>
          Already have an account? <Link to="/login" className="font-semibold hover:underline" style={{ color: '#2563EB' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
