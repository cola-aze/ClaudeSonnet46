const Database = require('better-sqlite3');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = path.join(__dirname, '../../data/blog.db');

let db;

function getDb() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    initDb(db);
  }
  return db;
}

function initDb(database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      summary TEXT,
      category TEXT DEFAULT 'uncategorized',
      tags TEXT DEFAULT '[]',
      views INTEGER DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  // 插入示例数据（仅当表为空时）
  const count = database.prepare('SELECT COUNT(*) as cnt FROM posts').get();
  if (count.cnt === 0) {
    const now = new Date().toISOString();
    const samplePosts = [
      {
        id: uuidv4(),
        title: '用 React 18 + Vite 搭建现代前端工程',
        content: `# 用 React 18 + Vite 搭建现代前端工程

## 前言

Vite 是由 Evan You 创建的新一代前端构建工具，它利用浏览器原生的 ES Module 特性，实现了极速的冷启动和热模块替换（HMR）。

## 为什么选择 Vite？

- **极速启动**：无需打包，服务启动时间恒定
- **即时热更新**：模块热替换速度更快
- **开箱即用**：支持 TypeScript、JSX、CSS 等

## 初始化项目

\`\`\`bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
\`\`\`

## 配置路径别名

\`\`\`typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
\`\`\`

## 总结

Vite + React 18 的组合是当下最流行的前端技术栈之一，具有极佳的开发体验和性能表现。`,
        summary: '介绍如何使用 React 18 和 Vite 搭建现代化前端工程，包含配置路径别名等实用技巧。',
        category: 'Frontend',
        tags: JSON.stringify(['React', 'Vite', 'TypeScript']),
        views: 128,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        title: 'Node.js + Express RESTful API 最佳实践',
        content: `# Node.js + Express RESTful API 最佳实践

## 项目结构

良好的项目结构是可维护性的基础。推荐使用 MVC 模式：

\`\`\`
src/
  controllers/   # 业务逻辑
  routes/        # 路由定义
  models/        # 数据模型
  middleware/    # 中间件
  server.js      # 入口文件
\`\`\`

## 错误处理中间件

\`\`\`javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});
\`\`\`

## 统一响应格式

\`\`\`javascript
// 成功
res.json({ success: true, data: result });

// 失败
res.status(400).json({ success: false, message: 'Bad Request' });
\`\`\`

## CORS 配置

\`\`\`javascript
const cors = require('cors');
app.use(cors({ origin: 'http://localhost:5173' }));
\`\`\`

## 总结

遵循 RESTful 规范和统一错误处理，能让你的 API 更加健壮和易于维护。`,
        summary: '总结 Node.js + Express 开发 RESTful API 的最佳实践，包括项目结构、错误处理、CORS 配置等。',
        category: 'Backend',
        tags: JSON.stringify(['Node.js', 'Express', 'API']),
        views: 95,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        title: 'TailwindCSS 打造极简高级 UI 设计',
        content: `# TailwindCSS 打造极简高级 UI 设计

## 设计理念

极简设计并不意味着单调，而是用最少的元素传达最多的信息。

## 核心原则

### 1. 大量留白
\`\`\`html
<div class="p-12 space-y-8">
  <!-- 内容 -->
</div>
\`\`\`

### 2. 卡片式布局
\`\`\`html
<div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
  <!-- 卡片内容 -->
</div>
\`\`\`

### 3. 精心选择的字体
\`\`\`css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

body {
  font-family: 'Inter', sans-serif;
}
\`\`\`

### 4. 优雅的过渡动画
\`\`\`html
<button class="transition-all duration-200 hover:scale-105 active:scale-95">
  点击我
</button>
\`\`\`

## 暗黑模式

TailwindCSS 内置暗黑模式支持，只需在类名前加 \`dark:\` 前缀即可。

## 总结

TailwindCSS 的原子化 CSS 方案让设计系统的实现变得高效而灵活。`,
        summary: '探讨如何使用 TailwindCSS 实现极简高级的 UI 设计，包括留白、卡片布局、暗黑模式等技巧。',
        category: 'Design',
        tags: JSON.stringify(['TailwindCSS', 'UI', 'Design']),
        views: 210,
        created_at: now,
        updated_at: now,
      },
    ];

    const insert = database.prepare(`
      INSERT INTO posts (id, title, content, summary, category, tags, views, created_at, updated_at)
      VALUES (@id, @title, @content, @summary, @category, @tags, @views, @created_at, @updated_at)
    `);

    for (const post of samplePosts) {
      insert.run(post);
    }
  }
}

module.exports = { getDb };
