const express = require('express');
const { body } = require('express-validator');
const {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.get('/:slug', getProductBySlug);
router.post(
  '/',
  protect,
  upload.single('image'),
  [
    body('name').notEmpty().withMessage('Tên xe là bắt buộc.'),
    body('category').notEmpty().withMessage('Loại xe là bắt buộc.'),
    body('brand').notEmpty().withMessage('Hãng xe là bắt buộc.'),
    body('price').isNumeric().withMessage('Giá phải là số.'),
    body('description').notEmpty().withMessage('Mô tả không được để trống.'),
  ],
  createProduct
);
router.put('/:id', protect, upload.single('image'), updateProduct);
router.delete('/:id', protect, deleteProduct);

module.exports = router;
