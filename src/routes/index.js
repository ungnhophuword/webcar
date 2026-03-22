const express = require('express');
const authRoutes = require('./authRoutes');
const productRoutes = require('./productRoutes');
const postRoutes = require('./postRoutes');
const contactRoutes = require('./contactRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/posts', postRoutes);
router.use('/contacts', contactRoutes);

module.exports = router;
