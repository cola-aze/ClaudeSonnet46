import { create } from 'zustand';
import { type Post, type Category, postApi } from '../lib/api';

interface BlogStore {
  posts: Post[];
  categories: Category[];
  loading: boolean;
  error: string | null;
  darkMode: boolean;

  fetchPosts: (params?: { category?: string; page?: number }) => Promise<void>;
  fetchCategories: () => Promise<void>;
  toggleDarkMode: () => void;
  setError: (msg: string | null) => void;
}

export const useBlogStore = create<BlogStore>((set, get) => ({
  posts: [],
  categories: [],
  loading: false,
  error: null,
  darkMode: localStorage.getItem('darkMode') === 'true',

  fetchPosts: async (params) => {
    set({ loading: true, error: null });
    try {
      const res = await postApi.getAll(params);
      set({ posts: res.data.posts, loading: false });
    } catch (err: unknown) {
      set({ error: (err as Error).message, loading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const res = await postApi.getCategories();
      set({ categories: res.data });
    } catch (_) { /* ignore */ }
  },

  toggleDarkMode: () => {
    const next = !get().darkMode;
    localStorage.setItem('darkMode', String(next));
    document.documentElement.classList.toggle('dark', next);
    set({ darkMode: next });
  },

  setError: (msg) => set({ error: msg }),
}));

// 初始化暗黑模式
const isDark = localStorage.getItem('darkMode') === 'true';
document.documentElement.classList.toggle('dark', isDark);
