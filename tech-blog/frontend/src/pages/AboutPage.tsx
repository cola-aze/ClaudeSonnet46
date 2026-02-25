import { Github, Mail, Twitter, Linkedin, Code2, Server, Database, Globe } from 'lucide-react';

const skills = [
  { label: '前端开发', items: ['React 18', 'Vue 3', 'TypeScript', 'TailwindCSS'] },
  { label: '后端开发', items: ['Node.js', 'Express', 'Python', 'FastAPI'] },
  { label: '数据库', items: ['PostgreSQL', 'MySQL', 'SQLite', 'Redis'] },
  { label: '工具链', items: ['Git', 'Docker', 'Vite', 'Linux'] },
];

const socialLinks = [
  { icon: <Github size={18} />, label: 'GitHub', href: 'https://github.com', handle: '@devblogger' },
  { icon: <Twitter size={18} />, label: 'Twitter', href: 'https://twitter.com', handle: '@devblogger' },
  { icon: <Linkedin size={18} />, label: 'LinkedIn', href: 'https://linkedin.com', handle: 'DevBlogger' },
  { icon: <Mail size={18} />, label: 'Email', href: 'mailto:hello@devblog.com', handle: 'hello@devblog.com' },
];

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14 fade-in">
      {/* 头像 + 简介 */}
      <section className="flex flex-col md:flex-row items-start gap-8 mb-16">
        <div
          className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl shrink-0"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
        >
          👨‍💻
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Hi, I'm DevBlogger 👋</h1>
          <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            一名热爱技术的全栈开发者，专注于 Web 前后端工程。
            我喜欢将复杂问题拆解成简单清晰的解决方案，热衷于开源和技术分享。
          </p>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            目前主要使用 React、Node.js 和 TypeScript 构建产品，
            探索 AI 与 Web 的融合应用，也会分享日常学习中的技术心得。
          </p>
        </div>
      </section>

      {/* 技术方向 */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>技术方向</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: <Code2 size={18} />, label: '前端工程', desc: '组件化设计、性能优化、工程化实践', color: '#3b82f6' },
            { icon: <Server size={18} />, label: '后端服务', desc: 'RESTful API、微服务、系统架构', color: '#10b981' },
            { icon: <Database size={18} />, label: '数据存储', desc: '关系型 & NoSQL 数据库设计与优化', color: '#f59e0b' },
            { icon: <Globe size={18} />, label: '开源 & 分享', desc: '参与开源项目、技术博客写作', color: '#8b5cf6' },
          ].map((item) => (
            <div
              key={item.label}
              className="p-5 rounded-2xl border"
              style={{ background: 'var(--bg-primary)', borderColor: 'var(--border)' }}
            >
              <div className="mb-3" style={{ color: item.color }}>{item.icon}</div>
              <p className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>{item.label}</p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 技能栈 */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>技能栈</h2>
        <div className="space-y-5">
          {skills.map((group) => (
            <div key={group.label}>
              <p className="text-xs font-medium mb-2.5" style={{ color: 'var(--text-secondary)' }}>{group.label}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium"
                    style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 联系方式 */}
      <section>
        <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>联系我</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border transition-all hover:shadow-md"
              style={{ background: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
            >
              <span style={{ color: 'var(--accent)' }}>{link.icon}</span>
              <div>
                <p className="text-sm font-medium">{link.label}</p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{link.handle}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
