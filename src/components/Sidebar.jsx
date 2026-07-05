import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';
import {
  LayoutDashboard, User, Briefcase, GraduationCap, FileText, BarChart3,
  Map, Mic, Code2, BookOpen, File, Building2, Shield, Bell, TrendingUp,
  Sun, Moon, Globe, ChevronLeft, ChevronRight, Menu, X, LogOut, Zap
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'dashboard', path: '/dashboard' },
  { icon: User, label: 'profile', path: '/profile' },
  { icon: FileText, label: 'resumeAnalyzer', path: '/resume-analyzer' },
  { icon: BarChart3, label: 'skillGap', path: '/skill-gap' },
  { icon: Map, label: 'roadmap', path: '/roadmap' },
  { icon: Briefcase, label: 'jobs', path: '/jobs' },
  { icon: GraduationCap, label: 'internships', path: '/internships' },
  { icon: Mic, label: 'mockInterview', path: '/mock-interview' },
  { icon: Code2, label: 'coding', path: '/coding' },
  { icon: BookOpen, label: 'learning', path: '/learning' },
  { icon: File, label: 'resumeBuilder', path: '/resume-builder' },
  { icon: TrendingUp, label: 'analytics', path: '/analytics' },
  { icon: Bell, label: 'notifications', path: '/notifications' },
];

const adminItems = [
  { icon: Shield, label: 'admin', path: '/admin' },
  { icon: Building2, label: 'company', path: '/company' },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t, toggleLang, lang } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };
  const isActive = (path) => location.pathname === path;

  const items = [...navItems, ...(user?.role === 'admin' || user?.role === 'company' ? adminItems : [])];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setIsOpen(false)} />}

      <aside className={`sidebar ${isOpen ? 'open' : ''} ${collapsed ? 'w-[70px]' : 'w-[260px]'}`}
        style={{ width: collapsed ? 70 : 260, transition: 'width 0.3s' }}>
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'var(--border-light)' }}>
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563EB, #8b5cf6)' }}>
                <Zap size={16} color="white" />
              </div>
              <span className="font-bold text-sm gradient-text">SkillBridge AI</span>
            </div>
          )}
          {collapsed && <div className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto" style={{ background: 'linear-gradient(135deg, #2563EB, #8b5cf6)' }}><Zap size={16} color="white" /></div>}
          <button onClick={() => setCollapsed(c => !c)} className="hidden md:flex p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" style={{ color: '#64748b' }}>
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
          <button onClick={() => setIsOpen(false)} className="md:hidden p-1 rounded-lg hover:bg-gray-100 transition-colors" style={{ color: '#64748b' }}>
            <X size={16} />
          </button>
        </div>

        {/* User info */}
        {!collapsed && user && (
          <div className="p-4 border-b" style={{ borderColor: 'var(--border-light)' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ background: 'linear-gradient(135deg, #2563EB, #8b5cf6)' }}>
                {user.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="overflow-hidden">
                <p className="font-semibold text-sm truncate">{user.name}</p>
                <p className="text-xs truncate" style={{ color: '#64748b' }}>{user.email}</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav items */}
        <nav className="p-3 flex-1 overflow-y-auto" style={{ height: 'calc(100vh - 200px)' }}>
          {items.map(({ icon: Icon, label, path }) => (
            <Link key={path} to={path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 transition-all duration-200 text-sm font-medium ${isActive(path) ? 'text-white shadow-lg' : 'hover:bg-gray-100'}`}
              style={isActive(path) ? { background: 'linear-gradient(135deg, #2563EB, #1d4ed8)', color: 'white' } : { color: '#475569' }}>
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{t(label)}</span>}
            </Link>
          ))}
        </nav>

        {/* Bottom controls */}
        <div className="p-3 border-t" style={{ borderColor: 'var(--border-light)' }}>
          <div className="flex items-center gap-2 mb-2">
            <button onClick={toggleTheme} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors text-sm w-full"
              style={{ color: '#475569' }}>
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              {!collapsed && <span>{theme === 'dark' ? t('lightMode') : t('darkMode')}</span>}
            </button>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <button onClick={toggleLang} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors text-sm w-full"
              style={{ color: '#475569' }}>
              <Globe size={16} />
              {!collapsed && <span>{lang === 'en' ? 'தமிழ்' : 'English'}</span>}
            </button>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors text-sm w-full"
            style={{ color: '#475569' }}>
            <LogOut size={16} />
            {!collapsed && <span>{t('logout')}</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
