import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Zap, ArrowRight } from 'lucide-react';

const DEMO_USERS = {
  student: { email: 'student@demo.com', password: 'demo1234' },
  admin: { email: 'admin@demo.com', password: 'admin1234' },
  company: { email: 'company@demo.com', password: 'company1234' },
};

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const isValid = useMemo(() => {
    return form.email.trim().length > 0 && form.password.trim().length > 0;
  }, [form.email, form.password]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const fillDemo = (role) => {
    setForm(DEMO_USERS[role]);
    toast.success('Demo credentials filled');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid || loading) return;

    setLoading(true);
    const toastId = toast.loading('Signing you in...');

    try {
      const data = await login(form.email.trim(), form.password);
      toast.dismiss(toastId);

      if (data?.success) {
        toast.success('Welcome back!');
        navigate('/dashboard', { replace: true });
        return;
      }

      toast.error(data?.message || 'Login failed. Please try again.');
    } catch (err) {
      toast.dismiss(toastId);
      toast.error(err?.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="hidden lg:flex flex-1 items-center justify-center p-12 relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-700 to-violet-700">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(139,92,246,0.28),transparent_60%)]" />
        <div className="relative text-white text-center max-w-lg">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-8 mx-auto bg-white/15 backdrop-blur-md shadow-lg">
            <Zap size={40} />
          </div>
          <h2 className="text-4xl font-black mb-4">Welcome Back!</h2>
          <p className="text-xl text-white/80 mb-8">
            Continue your career journey with AI-powered guidance.
          </p>

          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto text-left">
            {['AI Resume Analysis', 'Skill Gap Detection', 'Mock Interviews', 'Job Matching'].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 bg-white/10 rounded-xl p-3 text-sm font-medium border border-white/10"
              >
                <div className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-md animate-fadeIn">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-600 to-violet-600 shadow-md">
              <Zap size={18} color="white" />
            </div>
            <span className="font-black text-xl bg-gradient-to-r from-blue-700 to-violet-700 bg-clip-text text-transparent">
              SkillBridge AI
            </span>
          </div>

          <h1 className="text-3xl font-black mb-2 text-slate-900">Sign In</h1>
          <p className="mb-8 text-sm text-slate-500">
            Enter your credentials to access your account
          </p>

          <div className="grid grid-cols-3 gap-2 mb-6">
            {Object.keys(DEMO_USERS).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => fillDemo(role)}
                className="text-xs py-2 rounded-lg border font-semibold capitalize hover:bg-blue-50 transition-colors"
                style={{ color: '#2563EB', borderColor: '#2563EB' }}
              >
                Demo {role}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2 text-slate-700">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                className="input-field"
                aria-label="Email address"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold mb-2 text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="input-field pr-10"
                  aria-label="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              <div className="flex justify-end mt-1">
                <Link to="/forgot-password" className="text-xs font-medium hover:underline text-blue-600">
                  Forgot password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !isValid}
              className="btn-primary w-full justify-center py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="loader w-5 h-5 border-2 border-white border-t-transparent" />
              ) : (
                <>
                  Sign In <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-slate-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold hover:underline text-blue-600">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}