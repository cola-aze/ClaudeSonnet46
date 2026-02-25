import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// 响应拦截器统一处理错误
api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message = err.response?.data?.message || err.message || 'Network Error';
    return Promise.reject(new Error(message));
  }
);

export interface Post {
  id: string;
  title: string;
  content: string;
  summary: string;
  category: string;
  tags: string[];
  views: number;
  created_at: string;
  updated_at: string;
}

export interface PostListResponse {
  success: boolean;
  data: {
    posts: Post[];
    pagination: { total: number; page: number; limit: number; totalPages: number };
  };
}

export interface PostResponse {
  success: boolean;
  data: Post;
}

export interface Category {
  category: string;
  count: number;
}

export const postApi = {
  getAll: (params?: { category?: string; page?: number; limit?: number }) =>
    api.get<unknown, PostListResponse>('/posts', { params }),

  getById: (id: string) =>
    api.get<unknown, PostResponse>(`/posts/${id}`),

  create: (data: Partial<Post>) =>
    api.post<unknown, PostResponse>('/posts', data),

  update: (id: string, data: Partial<Post>) =>
    api.put<unknown, PostResponse>(`/posts/${id}`, data),

  delete: (id: string) =>
    api.delete<unknown, { success: boolean; message: string }>(`/posts/${id}`),

  getCategories: () =>
    api.get<unknown, { success: boolean; data: Category[] }>('/categories'),
};
