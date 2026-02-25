import { useEffect, useState } from 'react';
import { useBlogStore } from '../store/useBlogStore';
import PostCard from '../components/PostCard';
import { Search } from 'lucide-react';

export default function PostsPage() {
  const { posts, categories, loading, fetchPosts, fetchCategories } = useBlogStore();
  const [activeCategory, setActiveCategory] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchPosts({ category: activeCategory || undefined });
  }, [activeCategory]);

  const filtered = search
    ? posts.filter(
        (p) =>
          p.title.includes(search) ||
          p.summary?.includes(search) ||
          p.tags?.some((t) => t.includes(search))
      )
    : posts;

  return (
    <div className="max-w-5xl mx-auto px-6 py-14 fade-in">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>全部文章</h1>
        <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
          共 {posts.length} 篇文章，记录技术与思考
        </p>
      </div>

      {/* 搜索框 */}
      <div className="relative mb-8">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
        <input
          type="text"
          placeholder="搜索文章标题、摘要或标签..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all"
          style={{
            background: 'var(--bg-secondary)',
            borderColor: 'var(--border)',
            color: 'var(--text-primary)',
          }}
        />
      </div>

      {/* 分类过滤 */}
      <div className="flex items-center gap-2 flex-wrap mb-10">
        <button
          onClick={() => setActiveCategory('')}
          className="px-4 py-1.5 rounded-full text-xs font-medium border transition-all"
          style={{
            background: !activeCategory ? 'var(--accent)' : 'transparent',
            color: !activeCategory ? '#fff' : 'var(--text-secondary)',
            borderColor: !activeCategory ? 'var(--accent)' : 'var(--border)',
          }}
        >
          全部
        </button>
        {categories.map((cat) => (
          <button
            key={cat.category}
            onClick={() => setActiveCategory(cat.category)}
            className="px-4 py-1.5 rounded-full text-xs font-medium border transition-all"
            style={{
              background: activeCategory === cat.category ? 'var(--accent)' : 'transparent',
              color: activeCategory === cat.category ? '#fff' : 'var(--text-secondary)',
              borderColor: activeCategory === cat.category ? 'var(--accent)' : 'var(--border)',
            }}
          >
            {cat.category} ({cat.count})
          </button>
        ))}
      </div>

      {/* 文章列表 */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-48 rounded-2xl animate-pulse" style={{ background: 'var(--bg-secondary)' }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20" style={{ color: 'var(--text-secondary)' }}>
          <p className="text-4xl mb-3">📭</p>
          <p>暂无相关文章</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
