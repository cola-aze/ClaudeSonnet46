import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Server, Palette, Zap } from 'lucide-react';
import { useBlogStore } from '../store/useBlogStore';
import PostCard from '../components/PostCard';

const techStack = [
  { icon: <Code2 size={20} />, name: 'React 18', desc: '现代前端框架', color: '#61dafb' },
  { icon: <Zap size={20} />, name: 'Vite + TS', desc: '极速构建工具', color: '#646cff' },
  { icon: <Server size={20} />, name: 'Node.js', desc: '高性能后端运行时', color: '#68a063' },
  { icon: <Palette size={20} />, name: 'TailwindCSS', desc: '原子化 CSS 框架', color: '#38bdf8' },
];

export default function HomePage() {
  const { posts, loading, fetchPosts, fetchCategories } = useBlogStore();

  useEffect(() => {
    fetchPosts({ limit: 6 });
    fetchCategories();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 fade-in">
      {/* Hero 区域 */}
      <section className="text-center mb-20">
        <div
          className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full mb-6"
          style={{ background: 'rgba(59,130,246,0.08)', color: 'var(--accent)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          持续更新中
        </div>
        <h1
          className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          技术 · 思考 · 成长
        </h1>
        <p className="text-xl max-w-xl mx-auto leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>
          记录全栈开发的实践与思考，分享前沿技术与工程经验。
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            to="/posts"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 hover:scale-105"
            style={{ background: 'var(--accent)' }}
          >
            阅读文章 <ArrowRight size={16} />
          </Link>
          <Link
            to="/about"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border transition-all hover:opacity-80"
            style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          >
            关于我
          </Link>
        </div>
      </section>

      {/* 技术栈 */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold mb-8" style={{ color: 'var(--text-primary)' }}>技术栈</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="p-5 rounded-2xl border transition-all hover:shadow-md"
              style={{ background: 'var(--bg-primary)', borderColor: 'var(--border)' }}
            >
              <div className="mb-3" style={{ color: tech.color }}>{tech.icon}</div>
              <p className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>{tech.name}</p>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{tech.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 最新文章 */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>最新文章</h2>
          <Link
            to="/posts"
            className="flex items-center gap-1 text-sm font-medium transition-opacity hover:opacity-70"
            style={{ color: 'var(--accent)' }}
          >
            查看全部 <ArrowRight size={14} />
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[1, 2, 4].map((i) => (
              <div key={i} className="h-48 rounded-2xl animate-pulse" style={{ background: 'var(--bg-secondary)' }} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {posts.slice(0, 4).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
