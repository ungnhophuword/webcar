const { validationResult } = require('express-validator');
const Post = require('../models/Post');
const slugify = require('../utils/slugify');

const getPosts = async (req, res) => {
  const posts = await Post.find().sort({ publishedAt: -1 });
  res.json(posts);
};

const getPostBySlug = async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug });
  if (!post) {
    return res.status(404).json({ message: 'Không tìm thấy bài viết.' });
  }
  res.json(post);
};

const createPost = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const payload = {
    ...req.body,
    slug: slugify(req.body.title),
  };

  if (req.file) payload.image = `/uploads/${req.file.filename}`;

  const post = await Post.create(payload);
  res.status(201).json(post);
};

const updatePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ message: 'Không tìm thấy bài viết.' });
  }

  post.title = req.body.title ?? post.title;
  post.slug = req.body.title ? slugify(req.body.title) : post.slug;
  post.excerpt = req.body.excerpt ?? post.excerpt;
  post.content = req.body.content ?? post.content;
  if (req.file) post.image = `/uploads/${req.file.filename}`;

  await post.save();
  res.json(post);
};

const deletePost = async (req, res) => {
  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) {
    return res.status(404).json({ message: 'Không tìm thấy bài viết để xóa.' });
  }
  res.json({ message: 'Đã xóa bài viết.' });
};

module.exports = { getPosts, getPostBySlug, createPost, updatePost, deletePost };
