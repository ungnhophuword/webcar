const { validationResult } = require('express-validator');
const Product = require('../models/Product');
const slugify = require('../utils/slugify');

const getProducts = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 6;
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.keyword) {
    filter.$or = [
      { name: { $regex: req.query.keyword, $options: 'i' } },
      { brand: { $regex: req.query.keyword, $options: 'i' } },
    ];
  }
  if (req.query.minPrice || req.query.maxPrice) {
    filter.price = {};
    if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice);
  }

  const [items, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ]);

  res.json({
    items,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
};

const getProductBySlug = async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });
  if (!product) {
    return res.status(404).json({ message: 'Không tìm thấy sản phẩm.' });
  }
  res.json(product);
};

const createProduct = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const payload = {
    ...req.body,
    price: Number(req.body.price),
    stock: Number(req.body.stock || 0),
    featured: req.body.featured === 'true' || req.body.featured === true,
    slug: slugify(req.body.name),
    specifications: {
      engine: req.body.engine,
      power: req.body.power,
      fuelCapacity: req.body.fuelCapacity,
      weight: req.body.weight,
      colors: (req.body.colors || '').split(',').map((item) => item.trim()).filter(Boolean),
    },
  };

  if (req.file) {
    payload.image = `/uploads/${req.file.filename}`;
  }

  const product = await Product.create(payload);
  res.status(201).json(product);
};

const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Không tìm thấy sản phẩm để cập nhật.' });
  }

  Object.assign(product, {
    name: req.body.name ?? product.name,
    category: req.body.category ?? product.category,
    brand: req.body.brand ?? product.brand,
    price: req.body.price ? Number(req.body.price) : product.price,
    stock: req.body.stock ? Number(req.body.stock) : product.stock,
    description: req.body.description ?? product.description,
    featured:
      req.body.featured !== undefined
        ? req.body.featured === 'true' || req.body.featured === true
        : product.featured,
    slug: req.body.name ? slugify(req.body.name) : product.slug,
    specifications: {
      engine: req.body.engine ?? product.specifications.engine,
      power: req.body.power ?? product.specifications.power,
      fuelCapacity: req.body.fuelCapacity ?? product.specifications.fuelCapacity,
      weight: req.body.weight ?? product.specifications.weight,
      colors: req.body.colors
        ? req.body.colors.split(',').map((item) => item.trim()).filter(Boolean)
        : product.specifications.colors,
    },
  });

  if (req.file) product.image = `/uploads/${req.file.filename}`;

  await product.save();
  res.json(product);
};

const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Không tìm thấy sản phẩm để xóa.' });
  }
  res.json({ message: 'Đã xóa sản phẩm.' });
};

module.exports = {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
};
