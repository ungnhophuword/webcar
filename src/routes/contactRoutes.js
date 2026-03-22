const express = require('express');
const { body } = require('express-validator');
const { createContact, getContacts } = require('../controllers/contactController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post(
  '/',
  [
    body('fullName').notEmpty().withMessage('Vui lòng nhập họ tên.'),
    body('email').isEmail().withMessage('Email không hợp lệ.'),
    body('phone').isLength({ min: 8 }).withMessage('Số điện thoại không hợp lệ.'),
    body('message').isLength({ min: 10 }).withMessage('Nội dung tối thiểu 10 ký tự.'),
  ],
  createContact
);
router.get('/', protect, getContacts);

module.exports = router;
