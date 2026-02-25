const { getDb } = require('../models/db');
const { v4: uuidv4 } = require('uuid');

// GET /api/posts
const getAllPosts = (req, res) => {
  try {
    const db = getDb();
    const { category, tag, page = 1, limit = 10 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let query = 'SELECT id, title, summary, category, tags, views, created_at, updated_at FROM posts';
    const params = [];

    if (category) {
      query += ' WHERE category = ?';
      params.push(category);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const posts = db.prepare(query).all(...params);
    const totalQuery = category
      ? 'SELECT COUNT(*) as total FROM posts WHERE category = ?'
      : 'SELECT COUNT(*) as total FROM posts';
    const { total } = category
      ? db.prepare(totalQuery).get(category)
      : db.prepare(totalQuery).get();

    // 将 tags 从 JSON 字符串解析为数组
    const parsedPosts = posts.map((p) => ({ ...p, tags: JSON.parse(p.tags || '[]') }));

    res.json({
      success: true,
      data: {
        posts: parsedPosts,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/posts/:id
const getPostById = (req, res) => {
  try {
    const db = getDb();
    const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: '文章不存在' });
    }
    // 自增阅读量
    db.prepare('UPDATE posts SET views = views + 1 WHERE id = ?').run(req.params.id);

    res.json({
      success: true,
      data: { ...post, tags: JSON.parse(post.tags || '[]'), views: post.views + 1 },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/posts
const createPost = (req, res) => {
  try {
    const db = getDb();
    const { title, content, summary, category = 'uncategorized', tags = [] } = req.body;

    if (!title || !content) {
      return res.status(400).json({ success: false, message: '标题和内容不能为空' });
    }

    const now = new Date().toISOString();
    const id = uuidv4();

    db.prepare(`
      INSERT INTO posts (id, title, content, summary, category, tags, views, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)
    `).run(id, title, content, summary || '', category, JSON.stringify(tags), now, now);

    const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);
    res.status(201).json({
      success: true,
      data: { ...post, tags: JSON.parse(post.tags || '[]') },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/posts/:id
const updatePost = (req, res) => {
  try {
    const db = getDb();
    const { title, content, summary, category, tags } = req.body;
    const existing = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);

    if (!existing) {
      return res.status(404).json({ success: false, message: '文章不存在' });
    }

    const now = new Date().toISOString();
    db.prepare(`
      UPDATE posts
      SET title = ?, content = ?, summary = ?, category = ?, tags = ?, updated_at = ?
      WHERE id = ?
    `).run(
      title ?? existing.title,
      content ?? existing.content,
      summary ?? existing.summary,
      category ?? existing.category,
      tags ? JSON.stringify(tags) : existing.tags,
      now,
      req.params.id
    );

    const updated = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
    res.json({
      success: true,
      data: { ...updated, tags: JSON.parse(updated.tags || '[]') },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/posts/:id
const deletePost = (req, res) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: '文章不存在' });
    }
    db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id);
    res.json({ success: true, message: '文章已删除' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/categories
const getCategories = (req, res) => {
  try {
    const db = getDb();
    const categories = db.prepare(
      'SELECT category, COUNT(*) as count FROM posts GROUP BY category ORDER BY count DESC'
    ).all();
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost, getCategories };
