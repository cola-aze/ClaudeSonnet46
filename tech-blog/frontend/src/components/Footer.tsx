import { Github, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t mt-24" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          © 2026 DevBlog · 用心记录，与你分享
        </p>
        <div className="flex items-center gap-4">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
            style={{ color: 'var(--text-secondary)' }} className="hover:opacity-70 transition-opacity">
            <Github size={18} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"
            style={{ color: 'var(--text-secondary)' }} className="hover:opacity-70 transition-opacity">
            <Twitter size={18} />
          </a>
          <a href="mailto:hello@devblog.com" aria-label="Email"
            style={{ color: 'var(--text-secondary)' }} className="hover:opacity-70 transition-opacity">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
