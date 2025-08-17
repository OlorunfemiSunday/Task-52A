const express = require('express');
const dotenv = require('dotenv');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const authRoutes = require('./routes/auth.routes');
const postRoutes = require('./routes/post.routes');

dotenv.config();

const app = express();

// Body parser
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/posts', postRoutes);

// 404 and error handlers
app.use(notFound);
app.use(errorHandler);

module.exports = app;
