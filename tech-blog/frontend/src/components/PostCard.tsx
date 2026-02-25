import { Link } from 'react-router-dom';
import { Calendar, Eye, Tag } from 'lucide-react';
import { type Post } from '../lib/api';
import { formatDate } from '../lib/utils';

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link to={`/posts/${post.id}`} className="block group">
      <article
        className="p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg"
        style={{
          background: 'var(--bg-primary)',
          borderColor: 'var(--border)',
        }}
      >
        {/* 分类标签 */}
        <span
          className="inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-3"
          style={{ background: 'rgba(59,130,246,0.08)', color: 'var(--accent)' }}
        >
          {post.category}
        </span>

        {/* 标题 */}
        <h2
          className="text-lg font-semibold mb-2 leading-snug group-hover:text-blue-500 transition-colors line-clamp-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {post.title}
        </h2>

        {/* 摘要 */}
        {post.summary && (
          <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
            {post.summary}
          </p>
        )}

        {/* 标签 */}
        {post.tags?.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap mb-4">
            <Tag size={12} style={{ color: 'var(--text-secondary)' }} />
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-md"
                style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* 元信息 */}
        <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {formatDate(post.created_at)}
          </span>
          <span className="flex items-center gap-1">
            <Eye size={12} />
            {post.views} 次阅读
          </span>
        </div>
      </article>
    </Link>
  );
}
