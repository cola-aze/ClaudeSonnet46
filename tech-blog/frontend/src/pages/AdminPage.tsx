import { useState, useEffect } from 'react';
import { type Post, postApi } from '../lib/api';
import { Trash2, Pencil, Plus, X, Check, AlertCircle } from 'lucide-react';
import { formatDate } from '../lib/utils';

type Mode = 'list' | 'create' | 'edit';

const emptyForm = { title: '', content: '', summary: '', category: 'Frontend', tags: '' };

export default function AdminPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<Mode>('list');
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const showToast = (type: 'success' | 'error', msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3000);
  };

  const loadPosts = async () => {
    setLoading(true);
    try {
      const res = await postApi.getAll({ limit: 100 });
      setPosts(res.data.posts);
    } catch (e) {
      showToast('error', '加载失败');
    }
    setLoading(false);
  };

  useEffect(() => { loadPosts(); }, []);

  const openCreate = () => {
    setForm(emptyForm);
    setEditingPost(null);
    setMode('create');
  };

  const openEdit = (post: Post) => {
    setForm({
      title: post.title,
      content: post.content,
      summary: post.summary || '',
      category: post.category,
      tags: post.tags?.join(', ') || '',
    });
    setEditingPost(post);
    setMode('edit');
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确认删除这篇文章？')) return;
    try {
      await postApi.delete(id);
      showToast('success', '文章已删除');
      loadPosts();
    } catch (e) {
      showToast('error', '删除失败');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const payload = {
      title: form.title,
      content: form.content,
      summary: form.summary,
      category: form.category,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    };
    try {
      if (mode === 'create') {
        await postApi.create(payload);
        showToast('success', '文章创建成功！');
      } else if (mode === 'edit' && editingPost) {
        await postApi.update(editingPost.id, payload);
        showToast('success', '文章已更新！');
      }
      setMode('list');
      loadPosts();
    } catch (e) {
      showToast('error', (e as Error).message);
    }
    setSubmitting(false);
  };

  const inputStyle = {
    background: 'var(--bg-secondary)',
    borderColor: 'var(--border)',
    color: 'var(--text-primary)',
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-14 fade-in">
      {/* Toast 提醒 */}
      {toast && (
        <div
          className="fixed top-20 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium"
          style={{ background: toast.type === 'success' ? '#10b981' : '#ef4444', color: '#fff' }}
        >
          {toast.type === 'success' ? <Check size={14} /> : <AlertCircle size={14} />}
          {toast.msg}
        </div>
      )}

      {/* 标题 */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
            {mode === 'list' ? '文章管理' : mode === 'create' ? '新建文章' : '编辑文章'}
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {mode === 'list' ? `共 ${posts.length} 篇文章` : 'Markdown 格式'}
          </p>
        </div>
        {mode === 'list' ? (
          <button
            onClick={openCreate}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{ background: 'var(--accent)' }}
          >
            <Plus size={15} /> 新建文章
          </button>
        ) : (
          <button
            onClick={() => setMode('list')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm border transition-all"
            style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
          >
            <X size={14} /> 取消
          </button>
        )}
      </div>

      {/* 文章列表 */}
      {mode === 'list' && (
        <div className="space-y-3">
          {loading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-xl animate-pulse" style={{ background: 'var(--bg-secondary)' }} />
            ))
          ) : posts.length === 0 ? (
            <div className="text-center py-16" style={{ color: 'var(--text-secondary)' }}>
              <p className="text-4xl mb-3">✍️</p>
              <p>暂无文章，点击右上角新建</p>
            </div>
          ) : (
            posts.map((post) => (
              <div
                key={post.id}
                className="flex items-center justify-between p-5 rounded-xl border"
                style={{ background: 'var(--bg-primary)', borderColor: 'var(--border)' }}
              >
                <div className="flex-1 min-w-0 mr-4">
                  <p className="font-medium text-sm truncate mb-1" style={{ color: 'var(--text-primary)' }}>
                    {post.title}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {post.category} · {formatDate(post.created_at)} · {post.views} 次阅读
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => openEdit(post)}
                    className="p-2 rounded-lg border transition-colors hover:opacity-70"
                    style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="p-2 rounded-lg border transition-colors hover:opacity-70"
                    style={{ borderColor: '#fca5a5', color: '#ef4444' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* 新建 / 编辑表单 */}
      {(mode === 'create' || mode === 'edit') && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>标题 *</label>
            <input
              required
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="文章标题"
              className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
              style={inputStyle}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>分类</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                style={inputStyle}
              >
                {['Frontend', 'Backend', 'Design', 'DevOps', 'Algorithm', 'Other'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>标签（逗号分隔）</label>
              <input
                type="text"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                placeholder="React, TypeScript, ..."
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                style={inputStyle}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>摘要</label>
            <textarea
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              placeholder="一句话介绍这篇文章（可选）"
              rows={2}
              className="w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
              正文内容 * <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>(支持 Markdown)</span>
            </label>
            <textarea
              required
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="# 文章标题&#10;&#10;在这里使用 Markdown 编写正文..."
              rows={20}
              className="w-full px-4 py-3 rounded-xl border text-sm outline-none resize-y font-mono"
              style={inputStyle}
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white disabled:opacity-60"
              style={{ background: 'var(--accent)' }}
            >
              {submitting ? '提交中...' : mode === 'create' ? '发布文章' : '保存更改'}
            </button>
            <button
              type="button"
              onClick={() => setMode('list')}
              className="px-6 py-3 rounded-xl text-sm border"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
            >
              取消
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
