const express = require('express');
const cors = require('cors');
const path = require('path');
const postsRouter = require('./routes/posts');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// 请求日志
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.path}`);
  next();
});

// 路由
app.use('/api', postsRouter);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Tech Blog API is running!', timestamp: new Date().toISOString() });
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Not Found' });
});

// 全局错误处理
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Tech Blog Backend running at http://localhost:${PORT}`);
  console.log(`📦 API endpoints:`);
  console.log(`   GET    http://localhost:${PORT}/api/posts`);
  console.log(`   GET    http://localhost:${PORT}/api/posts/:id`);
  console.log(`   POST   http://localhost:${PORT}/api/posts`);
  console.log(`   PUT    http://localhost:${PORT}/api/posts/:id`);
  console.log(`   DELETE http://localhost:${PORT}/api/posts/:id`);
  console.log(`   GET    http://localhost:${PORT}/api/categories\n`);
});

module.exports = app;
