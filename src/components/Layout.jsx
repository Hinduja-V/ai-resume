import { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu, Bell, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="main-layout">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="page-content">
        {/* Topbar */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b" style={{ borderColor: 'var(--border-light)' }}>
          <button className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors" onClick={() => setSidebarOpen(true)}>
            <Menu size={20} style={{ color: '#475569' }} />
          </button>
          <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94a3b8' }} />
              <input className="input-field pl-9 py-2 text-sm" placeholder="Search jobs, skills, companies..." style={{ maxWidth: 380 }} />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/notifications" className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors">
              <Bell size={20} style={{ color: '#475569' }} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: '#ef4444' }} />
            </Link>
            <Link to="/profile" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                style={{ background: 'linear-gradient(135deg, #2563EB, #8b5cf6)' }}>
                {user?.name?.[0]?.toUpperCase() || 'U'}
              </div>
            </Link>
          </div>
        </div>
        <main className="animate-fadeIn">{children}</main>
      </div>
    </div>
  );
}
