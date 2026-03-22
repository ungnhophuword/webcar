const { validationResult } = require('express-validator');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const seedAdmin = async (req, res) => {
  const existingAdmin = await User.findOne({ email: req.body.email });
  if (existingAdmin) {
    return res.status(400).json({ message: 'Admin đã tồn tại.' });
  }

  const admin = await User.create(req.body);
  res.status(201).json({
    message: 'Tạo admin thành công.',
    data: { id: admin._id, email: admin.email },
  });
};

const loginAdmin = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng.' });
  }

  const token = generateToken({ id: user._id, role: user.role });

  res.json({
    message: 'Đăng nhập thành công.',
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
};

module.exports = { seedAdmin, loginAdmin };
