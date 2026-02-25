import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Terminal, Menu, X } from 'lucide-react';
import { useBlogStore } from '../store/useBlogStore';
import { useState } from 'react';

const navLinks = [
  { label: '首页', to: '/' },
  { label: '文章', to: '/posts' },
  { label: '关于我', to: '/about' },
  { label: '管理', to: '/admin' },
];

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useBlogStore();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md border-b"
      style={{
        background: darkMode ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.85)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'var(--accent)' }}
          >
            <Terminal size={16} color="#fff" />
          </span>
          DevBlog
        </Link>

        {/* 桌面导航 */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  background: active ? (darkMode ? 'rgba(96,165,250,0.1)' : 'rgba(59,130,246,0.06)') : 'transparent',
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* 暗黑模式切换 */}
          <button
            onClick={toggleDarkMode}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
            style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
            aria-label="切换暗黑模式"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* 移动端菜单按钮 */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* 移动端菜单 */}
      {menuOpen && (
        <div className="md:hidden border-t px-6 py-4 space-y-1" style={{ borderColor: 'var(--border)', background: 'var(--bg-primary)' }}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium"
              style={{ color: location.pathname === link.to ? 'var(--accent)' : 'var(--text-secondary)' }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
