import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Calendar, Eye, ArrowLeft, Tag } from 'lucide-react';
import { type Post, postApi } from '../lib/api';
import { formatDate } from '../lib/utils';

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    postApi
      .getById(id)
      .then((res) => {
        setPost(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-14">
        <div className="h-10 w-3/4 rounded-xl animate-pulse mb-4" style={{ background: 'var(--bg-secondary)' }} />
        <div className="h-4 w-1/2 rounded-lg animate-pulse mb-12" style={{ background: 'var(--bg-secondary)' }} />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-5 rounded-lg animate-pulse mb-3" style={{ background: 'var(--bg-secondary)' }} />
        ))}
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-5xl mb-4">😕</p>
        <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>{error || '文章不存在'}</p>
        <Link to="/posts" className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
          返回文章列表
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-14 fade-in">
      {/* 返回按钮 */}
      <Link
        to="/posts"
        className="inline-flex items-center gap-1.5 text-sm mb-10 transition-opacity hover:opacity-70"
        style={{ color: 'var(--text-secondary)' }}
      >
        <ArrowLeft size={14} /> 返回文章列表
      </Link>

      {/* 文章头部 */}
      <header className="mb-10">
        <span
          className="inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-4"
          style={{ background: 'rgba(59,130,246,0.08)', color: 'var(--accent)' }}
        >
          {post.category}
        </span>
        <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-5" style={{ color: 'var(--text-primary)' }}>
          {post.title}
        </h1>

        <div className="flex items-center gap-5 text-sm flex-wrap" style={{ color: 'var(--text-secondary)' }}>
          <span className="flex items-center gap-1.5"><Calendar size={14} />{formatDate(post.created_at)}</span>
          <span className="flex items-center gap-1.5"><Eye size={14} />{post.views} 次阅读</span>
          {post.tags?.length > 0 && (
            <span className="flex items-center gap-1.5 flex-wrap">
              <Tag size={14} />
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-md text-xs"
                  style={{ background: 'var(--bg-secondary)' }}
                >
                  {tag}
                </span>
              ))}
            </span>
          )}
        </div>
      </header>

      {/* 分割线 */}
      <hr className="mb-10" style={{ borderColor: 'var(--border)' }} />

      {/* Markdown 内容 */}
      <article className="prose prose-base max-w-none dark:prose-invert">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </article>

      {/* 底部 */}
      <div className="mt-16 pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
        <Link
          to="/posts"
          className="inline-flex items-center gap-1.5 text-sm transition-opacity hover:opacity-70"
          style={{ color: 'var(--accent)' }}
        >
          <ArrowLeft size={14} /> 浏览更多文章
        </Link>
      </div>
    </div>
  );
}
