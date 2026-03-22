const express = require('express');
const { body } = require('express-validator');
const {
  getPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost,
} = require('../controllers/postController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/', getPosts);
router.get('/:slug', getPostBySlug);
router.post(
  '/',
  protect,
  upload.single('image'),
  [
    body('title').notEmpty().withMessage('Tiêu đề là bắt buộc.'),
    body('excerpt').notEmpty().withMessage('Tóm tắt là bắt buộc.'),
    body('content').notEmpty().withMessage('Nội dung là bắt buộc.'),
  ],
  createPost
);
router.put('/:id', protect, upload.single('image'), updatePost);
router.delete('/:id', protect, deletePost);

module.exports = router;
