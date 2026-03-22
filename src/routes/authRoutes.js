const express = require('express');
const { body } = require('express-validator');
const { loginAdmin, seedAdmin } = require('../controllers/authController');

const router = express.Router();

router.post('/seed-admin', seedAdmin);
router.post(
  '/login',
  [body('email').isEmail().withMessage('Email không hợp lệ.'), body('password').notEmpty()],
  loginAdmin
);

module.exports = router;
